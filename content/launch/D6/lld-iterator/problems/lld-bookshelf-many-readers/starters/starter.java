import java.io.*;
import java.util.*;

class BookWalk {
    boolean hasNext() { return false; } // TODO

    String next() { return "none"; }

    void restart() {}

    BookWalk fork() { return new BookWalk(); }
}

class Bookshelf {
    void add(String title) {} // TODO

    BookWalk walk() { return new BookWalk(); }
}

// ---- The program around your classes. ----
public class Main {
    static String pairs(Bookshelf shelf) {
        List<String> found = new ArrayList<>();
        BookWalk first = shelf.walk();
        while (first.hasNext()) {
            String title = first.next();
            BookWalk second = first.fork();
            while (second.hasNext()) found.add(title + "+" + second.next());
        }
        return found.isEmpty() ? "-" : String.join(" ", found);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Map<String, Bookshelf> shelves = new HashMap<>();
        Map<String, BookWalk> walks = new HashMap<>();
        for (int q = in.nextInt(); q > 0; q--) {
            String name = in.next(), a = in.next();
            switch (name) {
                case "add" -> shelves.computeIfAbsent(a, k -> new Bookshelf()).add(in.next());
                case "walk" -> walks.put(a, shelves.computeIfAbsent(in.next(), k -> new Bookshelf()).walk());
                case "more" -> out.append(walks.get(a).hasNext() ? "yes\n" : "no\n");
                case "next" -> out.append(walks.get(a).next()).append('\n');
                case "restart" -> walks.get(a).restart();
                case "fork" -> walks.put(in.next(), walks.get(a).fork());
                default -> out.append(pairs(shelves.computeIfAbsent(a, k -> new Bookshelf()))).append('\n');
            }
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
