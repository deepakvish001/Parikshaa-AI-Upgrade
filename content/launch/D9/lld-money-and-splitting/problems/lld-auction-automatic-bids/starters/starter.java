import java.io.*;
import java.util.*;

interface Clock {
    long now();
}

interface StepRule {
    long step(long price);
}

interface Watcher {
    void outbid(String item, String name, long price);

    void sold(String item, String name, long price);

    void unsold(String item);
}

class AuctionHouse {
    AuctionHouse(Clock clock, Watcher watcher, long extra) {} // TODO

    boolean open(String item, long start, long reserve, long minutes, StepRule rule) { return false; }

    long next(String item) { return 0; }

    long price(String item) { return 0; }

    String leader(String item) { return ""; }

    long ends(String item) { return 0; }

    String bid(String item, String name, long amount) { return ""; }

    String autoBid(String item, String name, long limit) { return ""; }

    boolean stop(String item, String name) { return false; }

    int closeEnded() { return 0; }
}

// ---- The program around your classes. ----
class HandClock implements Clock {
    long time = 0;

    public long now() { return time; }
}

class FlatStep implements StepRule {
    private final long x;

    FlatStep(long x) { this.x = x; }

    public long step(long price) { return x; }
}

class PercentStep implements StepRule {
    private final long x;

    PercentStep(long x) { this.x = x; }

    public long step(long price) { return Math.max(1, price * x / 100); }
}

class Printer implements Watcher {
    private final StringBuilder out;

    Printer(StringBuilder out) { this.out = out; }

    public void outbid(String item, String name, long price) { out.append("outbid " + item + " " + name + " " + price + "\n"); }

    public void sold(String item, String name, long price) { out.append("sold " + item + " " + name + " " + price + "\n"); }

    public void unsold(String item) { out.append("unsold " + item + "\n"); }
}

public class Main {
    static String word(boolean done) { return done ? "ok" : "no"; }

    static StepRule rule(String kind, long x) { return kind.equals("flat") ? new FlatStep(x) : new PercentStep(x); }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        int q = in.nextInt();
        HandClock clock = new HandClock();
        AuctionHouse house = new AuctionHouse(clock, new Printer(out), in.nextLong());
        for (; q > 0; q--) {
            Object answer = null;
            switch (in.next()) {
                case "time" -> clock.time = in.nextLong();
                case "open" -> answer = word(house.open(in.next(), in.nextLong(), in.nextLong(), in.nextLong(), rule(in.next(), in.nextLong())));
                case "bid" -> answer = house.bid(in.next(), in.next(), in.nextLong());
                case "auto" -> answer = house.autoBid(in.next(), in.next(), in.nextLong());
                case "stop" -> answer = word(house.stop(in.next(), in.next()));
                case "close" -> answer = house.closeEnded();
                case "next" -> answer = house.next(in.next());
                case "price" -> answer = house.price(in.next());
                case "leader" -> answer = house.leader(in.next());
                default -> answer = house.ends(in.next());
            }
            if (answer != null) out.append(answer).append('\n');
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
