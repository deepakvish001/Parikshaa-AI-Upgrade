import java.io.*;
import java.util.*;

class Usage {
    final int minutes, gigs;

    Usage(int minutes, int gigs) {
        this.minutes = minutes;
        this.gigs = gigs;
    }
}

class Quote {
    final int price;
    final String reason;

    Quote(int price, String reason) {
        this.price = price;
        this.reason = reason;
    }
}

interface Plan {
    Quote quote(Usage usage);
}

class PayPerUse implements Plan {
    PayPerUse(int perMinute, int perGig) {} // TODO

    public Quote quote(Usage usage) { return null; }
}

class Pack implements Plan {
    Pack(int price, int minutes, int gigs) {}

    public Quote quote(Usage usage) { return null; }
}

class Adviser {
    boolean add(String name, Plan plan) { return false; }

    boolean remove(String name) { return false; }

    String advise(Usage usage) { return ""; }
}

// ---- The program around your classes. ----
class Trial implements Plan {
    private final int price;
    private int asked = 0;

    Trial(int price) { this.price = price; }

    public Quote quote(Usage usage) { return new Quote(price, "asked " + ++asked + " times"); }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Adviser adviser = new Adviser();
        for (int q = in.nextInt(); q > 0; q--) {
            String kind = in.next();
            if (kind.equals("advise")) {
                out.append(adviser.advise(new Usage(in.nextInt(), in.nextInt()))).append('\n');
                continue;
            }
            String name = in.next();
            if (kind.equals("remove")) {
                out.append(adviser.remove(name) ? "removed\n" : "unknown\n");
                continue;
            }
            Plan plan = switch (kind) {
                case "use" -> new PayPerUse(in.nextInt(), in.nextInt());
                case "pack" -> new Pack(in.nextInt(), in.nextInt(), in.nextInt());
                default -> new Trial(in.nextInt());
            };
            out.append(adviser.add(name, plan) ? "added\n" : "taken\n");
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
