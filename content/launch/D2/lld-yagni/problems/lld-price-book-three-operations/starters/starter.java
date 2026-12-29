import java.io.*;
import java.util.*;

interface Disk {
    void write(String line);
}

class PriceBook {
    // TODO: one line on the disk for each real change; keep only what is needed
    interface Hook {
        void changed(String action, String name);
    }

    private final Disk disk;
    private final Map<String, Integer> prices = new HashMap<>();
    private final List<String> queue = new ArrayList<>();
    private final List<Hook> hooks = new ArrayList<>();

    PriceBook(Disk disk) { this.disk = disk; }

    void set(String name, int price) {
        prices.put(name, price);
        disk.write("set " + name + " " + price);
        changed("set", name);
    }

    int get(String name) { return prices.getOrDefault(name, -1); }

    boolean remove(String name) {
        boolean known = prices.remove(name) != null;
        disk.write("remove " + name);
        changed("remove", name);
        return known;
    }

    // Reads lines like "tea 10" from another program.
    void importLines(List<String> lines) {
        for (String line : lines) {
            String[] words = line.split(" ");
            set(words[0], Integer.parseInt(words[1]));
        }
    }

    // Copies everything that changed into another book.
    void sync(PriceBook other) {
        for (String name : queue) {
            if (prices.containsKey(name)) other.set(name, prices.get(name));
            else other.remove(name);
        }
        queue.clear();
    }

    // A hook hears about every change.
    void addHook(Hook hook) { hooks.add(hook); }

    private void changed(String action, String name) {
        queue.add(name);
        disk.write("queue " + name);
        for (Hook hook : hooks) hook.changed(action, name);
    }
}

// ---- The program around your classes. ----
class LogDisk implements Disk {
    final List<String> lines = new ArrayList<>();

    public void write(String line) { lines.add(line); }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        LogDisk[] disks = {new LogDisk(), new LogDisk()};
        PriceBook[] books = {new PriceBook(disks[0]), new PriceBook(disks[1])};
        int shop = 0;
        for (int q = in.nextInt(); q > 0; q--) {
            switch (in.next()) {
                case "shop" -> shop = in.next().equals("a") ? 0 : 1;
                case "set" -> books[shop].set(in.next(), in.nextInt());
                case "get" -> out.append(books[shop].get(in.next())).append('\n');
                case "remove" -> out.append(books[shop].remove(in.next()) ? "yes\n" : "no\n");
                default -> {
                    List<String> lines = disks[shop].lines;
                    out.append(lines.isEmpty() ? "-" : String.join(", ", lines)).append('\n');
                    lines.clear();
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
