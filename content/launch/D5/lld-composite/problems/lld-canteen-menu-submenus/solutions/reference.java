import java.io.*;
import java.util.*;

interface Entry {
    String name();

    List<String> lines(int depth);

    Entry find(List<String> path);
}

class Dish implements Entry {
    private final String name;
    private final int price;

    Dish(String name, int price) {
        this.name = name;
        this.price = price;
    }

    public String name() { return name; }

    public List<String> lines(int depth) { return List.of(".".repeat(depth) + name + " " + price); }

    public Entry find(List<String> path) { return path.isEmpty() ? this : null; }
}

class Menu implements Entry {
    private final String name;
    private final List<Entry> entries = new ArrayList<>();

    Menu(String name) { this.name = name; }

    boolean add(Entry entry) {
        for (Entry e : entries) if (e.name().equals(entry.name())) return false;
        return entries.add(entry);
    }

    public String name() { return name; }

    public List<String> lines(int depth) {
        List<String> out = new ArrayList<>();
        out.add(".".repeat(depth) + name);
        for (Entry e : entries) out.addAll(e.lines(depth + 1));
        return out;
    }

    public Entry find(List<String> path) {
        if (path.isEmpty()) return this;
        for (Entry e : entries) {
            if (e.name().equals(path.get(0))) return e.find(path.subList(1, path.size()));
        }
        return null;
    }
}

// ---- The program around your classes. ----
class Combo implements Entry {
    private final String name;
    private final int price;
    private final Entry free;

    Combo(String name, int price, String free) {
        this.name = name;
        this.price = price;
        this.free = new Dish(free, 0);
    }

    public String name() { return name; }

    public List<String> lines(int depth) {
        String dots = ".".repeat(depth);
        return List.of(dots + name + " " + price, dots + "with " + free.name());
    }

    public Entry find(List<String> path) {
        if (path.isEmpty()) return this;
        return path.size() == 1 && path.get(0).equals(free.name()) ? free : null;
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Menu root = new Menu("canteen");
        for (int q = in.nextInt(); q > 0; q--) {
            String name = in.next(), where = in.next();
            List<String> path = new ArrayList<>();
            if (!where.equals("-")) path.addAll(Arrays.asList(where.split("/")));
            Entry spot = root.find(path);
            if (name.equals("show")) {
                if (spot == null) {
                    out.append("nowhere\n");
                    continue;
                }
                out.append("at ").append(path.isEmpty() ? "-" : String.join("/", path)).append('\n');
                for (String line : spot.lines(0)) out.append(line).append('\n');
                continue;
            }
            Entry entry = switch (name) {
                case "menu" -> new Menu(in.next());
                case "dish" -> new Dish(in.next(), in.nextInt());
                default -> new Combo(in.next(), in.nextInt(), in.next());
            };
            if (!(spot instanceof Menu)) out.append("nowhere\n");
            else out.append(((Menu) spot).add(entry) ? "added\n" : "taken\n");
        }
        System.out.print(out);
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
