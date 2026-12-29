import java.io.*;
import java.util.*;

interface Offer {
    long priceAfter(long total);
}

class NoOffer implements Offer {
    public long priceAfter(long total) { return 0; } // TODO
}

class FlatOff implements Offer {
    FlatOff(long amount) {}

    public long priceAfter(long total) { return 0; }
}

class PercentOff implements Offer {
    PercentOff(long percent) {}

    public long priceAfter(long total) { return 0; }
}

class Counter {
    Counter(Offer offer) {}

    void setOffer(Offer offer) {}

    long bill(long total) { return 0; }

    long earned() { return 0; }
}

// ---- The program around your classes. ----
class HalfAbove implements Offer {
    private final long limit;

    HalfAbove(long limit) { this.limit = limit; }

    public long priceAfter(long total) { return total - Math.max(0, total - limit) / 2; }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Counter[] counters = {new Counter(new NoOffer()), new Counter(new NoOffer())};
        for (int q = in.nextInt(); q > 0; q--) {
            String name = in.next();
            Counter counter = counters[in.nextInt() - 1];
            switch (name) {
                case "none" -> counter.setOffer(new NoOffer());
                case "flat" -> counter.setOffer(new FlatOff(in.nextLong()));
                case "percent" -> counter.setOffer(new PercentOff(in.nextLong()));
                case "half" -> counter.setOffer(new HalfAbove(in.nextLong()));
                case "bill" -> out.append(counter.bill(in.nextLong())).append('\n');
                default -> out.append(counter.earned()).append('\n');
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
