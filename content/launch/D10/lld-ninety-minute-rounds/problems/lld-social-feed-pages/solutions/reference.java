import java.io.*;
import java.util.*;

class Post {
    final int id;
    final String author;
    String text;

    Post(int id, String author, String text) {
        this.id = id;
        this.author = author;
        this.text = text;
    }
}

class Page {
    final List<Integer> items;
    final int next;

    Page(List<Integer> items, int next) {
        this.items = items;
        this.next = next;
    }
}

interface Filter {
    boolean allows(Post post);
}

class Member {
    private final String name;
    final Set<String> follows = new HashSet<>(), blocked = new HashSet<>();
    final Set<Integer> hidden = new HashSet<>();
    final List<Filter> filters = new ArrayList<>();

    Member(String name) { this.name = name; }

    boolean sees(Post post) {
        if (!post.author.equals(name) && !follows.contains(post.author)) return false;
        if (hidden.contains(post.id)) return false;
        for (Filter f : filters) if (!f.allows(post)) return false;
        return true;
    }
}

class Network {
    private final Map<String, Member> members = new HashMap<>();
    private final TreeMap<Integer, Post> posts = new TreeMap<>();
    private int made = 0;

    boolean join(String name) { return members.putIfAbsent(name, new Member(name)) == null; }

    private boolean arePair(String name, String other) {
        return !name.equals(other) && members.containsKey(name) && members.containsKey(other);
    }

    boolean follow(String name, String other) {
        if (!arePair(name, other)) return false;
        Member me = members.get(name);
        if (me.blocked.contains(other) || members.get(other).blocked.contains(name)) return false;
        return me.follows.add(other);
    }

    boolean unfollow(String name, String other) {
        return arePair(name, other) && members.get(name).follows.remove(other);
    }

    boolean block(String name, String other) {
        if (!arePair(name, other) || !members.get(name).blocked.add(other)) return false;
        members.get(name).follows.remove(other);
        members.get(other).follows.remove(name);
        return true;
    }

    boolean unblock(String name, String other) {
        return arePair(name, other) && members.get(name).blocked.remove(other);
    }

    int post(String name, String text) {
        if (!members.containsKey(name)) return 0;
        made++;
        posts.put(made, new Post(made, name, text));
        return made;
    }

    private boolean isAuthor(String name, int id) {
        return posts.containsKey(id) && posts.get(id).author.equals(name);
    }

    boolean editPost(String name, int id, String text) {
        if (!isAuthor(name, id)) return false;
        posts.get(id).text = text;
        return true;
    }

    boolean deletePost(String name, int id) { return isAuthor(name, id) && posts.remove(id) != null; }

    boolean hide(String name, int id) {
        return members.containsKey(name) && posts.containsKey(id) && members.get(name).hidden.add(id);
    }

    boolean addFilter(String name, Filter filter) {
        return members.containsKey(name) && members.get(name).filters.add(filter);
    }

    private List<Integer> feed(String name) {
        List<Integer> ids = new ArrayList<>();
        Member me = members.get(name);
        if (me == null) return ids;
        for (Post p : posts.descendingMap().values()) if (me.sees(p)) ids.add(p.id);
        return ids;
    }

    Page page(String name, int before, int size) {
        List<Integer> items = new ArrayList<>();
        for (int id : feed(name)) {
            if (before != 0 && id >= before) continue;
            if (items.size() == size) return new Page(items, items.get(size - 1));
            items.add(id);
        }
        return new Page(items, 0);
    }

    int newer(String name, int after) {
        int found = 0;
        for (int id : feed(name)) if (id > after) found++;
        return found;
    }
}

// ---- The program around your classes. ----
class NoWord implements Filter {
    private final String word;

    NoWord(String word) { this.word = word; }

    public boolean allows(Post post) { return !post.text.contains(word); }
}

class NoAuthor implements Filter {
    private final String name;

    NoAuthor(String name) { this.name = name; }

    public boolean allows(Post post) { return !post.author.equals(name); }
}

public class Main {
    static String show(Page page) {
        StringBuilder line = new StringBuilder();
        for (int id : page.items) line.append(id).append(' ');
        return (page.items.isEmpty() ? "- " : line) + "next " + page.next;
    }

    static String word(boolean ok) { return ok ? "yes" : "no"; }

    public static void main(String[] args) throws IOException {
        In in = new In();
        Map<String, Network> nets = new HashMap<>();
        Network n = new Network();
        nets.put("main", n);
        for (int q = in.nextInt(); q > 0; q--) {
            String name = in.next(), a = in.next();
            if (name.equals("net")) {
                n = nets.computeIfAbsent(a, k -> new Network());
                continue;
            }
            System.out.println(switch (name) {
                case "join" -> word(n.join(a));
                case "follow" -> word(n.follow(a, in.next()));
                case "unfollow" -> word(n.unfollow(a, in.next()));
                case "block" -> word(n.block(a, in.next()));
                case "unblock" -> word(n.unblock(a, in.next()));
                case "post" -> "" + n.post(a, in.next());
                case "edit" -> word(n.editPost(a, in.nextInt(), in.next()));
                case "delete" -> word(n.deletePost(a, in.nextInt()));
                case "hide" -> word(n.hide(a, in.nextInt()));
                case "noword" -> word(n.addFilter(a, new NoWord(in.next())));
                case "noauthor" -> word(n.addFilter(a, new NoAuthor(in.next())));
                case "page" -> show(n.page(a, in.nextInt(), in.nextInt()));
                default -> "" + n.newer(a, in.nextInt());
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
