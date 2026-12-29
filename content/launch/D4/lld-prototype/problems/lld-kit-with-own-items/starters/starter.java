import java.io.*;
import java.util.*;

class Item {
    final String name;
    int count;

    Item(String name, int count) {
        this.name = name;
        this.count = count;
    }

    boolean use(int n) {
        if (n > count) return false;
        count -= n;
        return true;
    }
}

class Kit {
    Kit(String name) {} // TODO

    String name() { return ""; }

    boolean add(Item item) { return false; }

    Item find(String name) { return null; }

    boolean remove(String name) { return false; }

    List<Item> items() { return new ArrayList<>(); }

    Kit clone(String name) { return new Kit(name); }
}

// ---- The program around your classes. ----
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Map<String, Kit> kits = new HashMap<>();
        for (int q = in.nextInt(); q > 0; q--) {
            String command = in.next(), name = in.next();
            Kit kit = kits.get(name);
            switch (command) {
                case "kit" -> kits.put(name, new Kit(name));
                case "clone" -> {
                    String to = in.next();
                    kits.put(to, kit.clone(to));
                }
                case "add" -> out.append(kit.add(new Item(in.next(), in.nextInt())) ? "yes\n" : "no\n");
                case "use" -> {
                    Item item = kit.find(in.next());
                    int n = in.nextInt();
                    out.append(item == null ? "none\n" : item.use(n) ? "yes\n" : "no\n");
                }
                case "remove" -> out.append(kit.remove(in.next()) ? "yes\n" : "no\n");
                default -> {
                    List<Item> listed = kit.items();
                    out.append(kit.name());
                    for (Item item : listed) out.append(' ').append(item.name).append(':').append(item.count);
                    out.append(listed.isEmpty() ? " -\n" : "\n");
                    listed.clear();
                }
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
