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

class Network {
    boolean join(String name) { return false; } // TODO

    boolean follow(String name, String other) { return false; }

    boolean unfollow(String name, String other) { return false; }

    boolean block(String name, String other) { return false; }

    boolean unblock(String name, String other) { return false; }

    int post(String name, String text) { return 0; }

    boolean editPost(String name, int id, String text) { return false; }

    boolean deletePost(String name, int id) { return false; }

    boolean hide(String name, int id) { return false; }

    boolean addFilter(String name, Filter filter) { return false; }

    Page page(String name, int before, int size) { return new Page(new ArrayList<>(), 0); }

    int newer(String name, int after) { return 0; }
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
