import java.io.*;
import java.util.*;

interface Packable {
    long weight();
}

class Item implements Packable {
    private final long grams;

    Item(long grams) { this.grams = grams; }

    public long weight() { return grams; }
}

class Box implements Packable {
    private final long grams;
    private final List<Packable> things = new ArrayList<>();

    Box(long grams) { this.grams = grams; }

    void put(Packable thing) { things.add(thing); }

    public long weight() {
        long sum = grams;
        for (Packable t : things) sum += t.weight();
        return sum;
    }
}

// ---- The program around your classes. ----
class Bottle implements Packable {
    private long grams;

    Bottle(long grams) { this.grams = grams; }

    void pour(long more) { grams += more; }

    public long weight() { return grams; }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Map<String, Packable> things = new HashMap<>();
        for (int q = in.nextInt(); q > 0; q--) {
            String name = in.next(), key = in.next();
            switch (name) {
                case "item" -> things.put(key, new Item(in.nextLong()));
                case "box" -> things.put(key, new Box(in.nextLong()));
                case "bottle" -> things.put(key, new Bottle(in.nextLong()));
                case "pour" -> ((Bottle) things.get(key)).pour(in.nextLong());
                case "put" -> ((Box) things.get(in.next())).put(things.get(key));
                default -> out.append(things.get(key).weight()).append('\n');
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
