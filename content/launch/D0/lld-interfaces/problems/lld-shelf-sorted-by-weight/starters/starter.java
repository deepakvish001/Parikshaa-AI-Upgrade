import java.io.*;
import java.util.*;

interface Weighed {
    String name();

    long grams();
}

class Parcel implements Weighed {
    Parcel(String name, long grams) {} // TODO

    public String name() { return ""; }

    public long grams() { return 0; }
}

class Sack implements Weighed {
    Sack(String name, long kilos) {}

    public String name() { return ""; }

    public long grams() { return 0; }
}

class Crate implements Weighed {
    Crate(String name, long bottles, long each) {}

    public String name() { return ""; }

    public long grams() { return 0; }
}

class Shelf {
    void add(Weighed item) {}

    List<String> names() { return new ArrayList<>(); }

    String heaviest() { return ""; }
}

// ---- The program around your classes. ----
class Bucket implements Weighed {
    private final String name;
    private long water = 0;

    Bucket(String name) { this.name = name; }

    void pour(long grams) { water += grams; }

    public String name() { return name; }

    public long grams() { return 500 + water; }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Shelf shelf = new Shelf();
        Map<String, Bucket> buckets = new HashMap<>();
        for (int q = in.nextInt(); q > 0; q--) {
            switch (in.next()) {
                case "new" -> shelf = new Shelf();
                case "parcel" -> shelf.add(new Parcel(in.next(), in.nextLong()));
                case "sack" -> shelf.add(new Sack(in.next(), in.nextLong()));
                case "crate" -> shelf.add(new Crate(in.next(), in.nextLong(), in.nextLong()));
                case "bucket" -> {
                    Bucket bucket = new Bucket(in.next());
                    buckets.put(bucket.name(), bucket);
                    shelf.add(bucket);
                }
                case "pour" -> buckets.get(in.next()).pour(in.nextLong());
                case "names" -> {
                    String line = String.join(" ", shelf.names());
                    out.append(line.isEmpty() ? "-" : line).append('\n');
                }
                default -> {
                    String name = shelf.heaviest();
                    out.append(name.isEmpty() ? "-" : name).append('\n');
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
