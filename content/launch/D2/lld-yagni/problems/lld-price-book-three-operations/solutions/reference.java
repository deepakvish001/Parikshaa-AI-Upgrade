import java.io.*;
import java.util.*;

interface Disk {
    void write(String line);
}

class PriceBook {
    private final Disk disk;
    private final Map<String, Integer> prices = new HashMap<>();

    PriceBook(Disk disk) { this.disk = disk; }

    void set(String name, int price) {
        if (get(name) == price) return;
        prices.put(name, price);
        disk.write("set " + name + " " + price);
    }

    int get(String name) { return prices.getOrDefault(name, -1); }

    boolean remove(String name) {
        if (prices.remove(name) == null) return false;
        disk.write("remove " + name);
        return true;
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
