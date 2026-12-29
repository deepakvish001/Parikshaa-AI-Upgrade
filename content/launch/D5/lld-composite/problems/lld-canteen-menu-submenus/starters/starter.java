import java.io.*;
import java.util.*;

interface Entry {
    String name();

    List<String> lines(int depth);

    Entry find(List<String> path);
}

class Dish implements Entry {
    Dish(String name, int price) {} // TODO

    public String name() { return ""; }

    public List<String> lines(int depth) { return new ArrayList<>(); }

    public Entry find(List<String> path) { return null; }
}

class Menu implements Entry {
    Menu(String name) {}

    boolean add(Entry entry) { return false; }

    public String name() { return ""; }

    public List<String> lines(int depth) { return new ArrayList<>(); }

    public Entry find(List<String> path) { return null; }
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
