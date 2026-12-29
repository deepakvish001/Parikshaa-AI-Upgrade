import java.io.*;
import java.util.*;

interface Clock {
    int now();
}

enum Right {
    NONE, READ, WRITE;

    static Right of(String word) { return valueOf(word.toUpperCase()); }

    boolean covers(Right other) { return compareTo(other) >= 0; }
}

class Item {
    final String name;
    final boolean isFolder;
    private final String topOwner;
    Item parent;
    final Map<String, Right> shared = new HashMap<>();
    final Map<String, Item> inside = new TreeMap<>();

    Item(String name, boolean isFolder, Item parent, String topOwner) {
        this.name = name;
        this.isFolder = isFolder;
        this.parent = parent;
        this.topOwner = topOwner;
        if (parent != null) parent.inside.put(name, this);
    }

    boolean isWithin(Item other) {
        for (Item at = this; at != null; at = at.parent) if (at == other) return true;
        return false;
    }

    String owner() { return parent == null ? topOwner : parent.owner(); }

    Right rightOf(String user) {
        if (user.equals(owner())) return Right.WRITE;
        for (Item at = this; at != null; at = at.parent) {
            if (at.shared.containsKey(user)) return at.shared.get(user);
        }
        return Right.NONE;
    }
}

class Link {
    final Item item;
    final String maker;
    private final Right right;
    private final int ends;

    Link(Item item, String maker, Right right, int ends) {
        this.item = item;
        this.maker = maker;
        this.right = right;
        this.ends = ends;
    }

    boolean allows(Item asked, Right wanted, int now) {
        return now < ends && asked.isWithin(item) && right.covers(wanted) && asked.rightOf(maker).covers(wanted);
    }
}

class Drive {
    private final Clock clock;
    private final Map<String, Item> items = new HashMap<>();
    private final Map<String, Link> links = new HashMap<>();
    private int made = 0;

    Drive(Clock clock) { this.clock = clock; }

    boolean openSpace(String user, String folder) {
        if (items.containsKey(folder)) return false;
        items.put(folder, new Item(folder, true, null, user));
        return true;
    }

    boolean addFolder(String user, String item, String folder) { return add(user, item, folder, true); }

    boolean addFile(String user, String item, String folder) { return add(user, item, folder, false); }

    private boolean add(String user, String name, String folder, boolean isFolder) {
        if (items.containsKey(name) || !canFill(user, folder)) return false;
        items.put(name, new Item(name, isFolder, items.get(folder), null));
        return true;
    }

    private boolean canFill(String user, String folder) {
        return can(user, folder, "write") && items.get(folder).isFolder;
    }

    boolean share(String user, String item, String other, String right) {
        Item found = items.get(item);
        if (found == null || !found.owner().equals(user) || other.equals(user)) return false;
        found.shared.put(other, Right.of(right));
        return true;
    }

    boolean move(String user, String item, String folder) {
        if (!can(user, item, "write") || !canFill(user, folder)) return false;
        Item found = items.get(item), goal = items.get(folder);
        if (found.parent == null || goal.isWithin(found)) return false;
        found.parent.inside.remove(item);
        found.parent = goal;
        goal.inside.put(item, found);
        return true;
    }

    boolean remove(String user, String item) {
        if (!can(user, item, "write")) return false;
        Item found = items.get(item);
        links.values().removeIf(link -> link.item.isWithin(found));
        items.values().removeIf(each -> each.isWithin(found));
        if (found.parent != null) found.parent.inside.remove(item);
        return true;
    }

    boolean can(String user, String item, String right) {
        Item found = items.get(item);
        return found != null && found.rightOf(user).covers(Right.of(right));
    }

    List<String> namesIn(String user, String folder) {
        List<String> names = new ArrayList<>();
        if (!can(user, folder, "read")) return names;
        for (String name : items.get(folder).inside.keySet()) if (can(user, name, "read")) names.add(name);
        return names;
    }

    String makeLink(String user, String item, String right, int minutes) {
        if (!can(user, item, right)) return "";
        String name = "link" + ++made;
        links.put(name, new Link(items.get(item), user, Right.of(right), clock.now() + minutes));
        return name;
    }

    boolean cutLink(String user, String link) {
        Link found = links.get(link);
        if (found == null || !(user.equals(found.maker) || user.equals(found.item.owner()))) return false;
        links.remove(link);
        return true;
    }

    boolean canByLink(String link, String item, String right) {
        Link found = links.get(link);
        Item asked = items.get(item);
        return found != null && asked != null && found.allows(asked, Right.of(right), clock.now());
    }
}

// ---- The program around your classes. ----
class HandClock implements Clock {
    int minute = 0;

    public int now() { return minute; }
}

public class Main {
    static String or(String text, String other) { return text.isEmpty() ? other : text; }

    static String word(boolean ok) { return ok ? "yes" : "no"; }

    public static void main(String[] args) throws IOException {
        In in = new In();
        HandClock clock = new HandClock();
        Map<String, Drive> drives = new HashMap<>();
        Drive d = new Drive(clock);
        drives.put("main", d);
        for (int q = in.nextInt(); q > 0; q--) {
            String name = in.next(), a = in.next();
            if (name.equals("drive")) {
                d = drives.computeIfAbsent(a, k -> new Drive(clock));
                continue;
            }
            if (name.equals("pass")) {
                clock.minute += Integer.parseInt(a);
                continue;
            }
            String b = in.next();
            System.out.println(switch (name) {
                case "space" -> word(d.openSpace(a, b));
                case "folder" -> word(d.addFolder(a, b, in.next()));
                case "file" -> word(d.addFile(a, b, in.next()));
                case "share" -> word(d.share(a, b, in.next(), in.next()));
                case "move" -> word(d.move(a, b, in.next()));
                case "remove" -> word(d.remove(a, b));
                case "can" -> word(d.can(a, b, in.next()));
                case "names" -> or(String.join(" ", d.namesIn(a, b)), "-");
                case "link" -> or(d.makeLink(a, b, in.next(), in.nextInt()), "denied");
                case "cut" -> word(d.cutLink(a, b));
                default -> word(d.canByLink(a, b, in.next()));
            });
        }
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
