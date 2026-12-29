import java.io.*;
import java.util.*;

interface Offer {
    long priceAfter(long total);
}

class NoOffer implements Offer {
    public long priceAfter(long total) { return total; }
}

class FlatOff implements Offer {
    private final long amount;

    FlatOff(long amount) { this.amount = amount; }

    public long priceAfter(long total) { return Math.max(0, total - amount); }
}

class PercentOff implements Offer {
    private final long percent;

    PercentOff(long percent) { this.percent = percent; }

    public long priceAfter(long total) { return total - total * percent / 100; }
}

class Counter {
    private Offer offer;
    private long earned = 0;

    Counter(Offer offer) { this.offer = offer; }

    void setOffer(Offer offer) { this.offer = offer; }

    long bill(long total) {
        long price = offer.priceAfter(total);
        earned += price;
        return price;
    }

    long earned() { return earned; }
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
