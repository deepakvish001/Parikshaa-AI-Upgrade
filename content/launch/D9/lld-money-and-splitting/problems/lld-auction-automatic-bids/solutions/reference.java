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

class Auction {
    final String item;
    private final long start, reserve;
    private final StepRule rule;
    private final Map<String, Long> limits = new LinkedHashMap<>();
    long end, price = 0;
    String leader = "-";
    boolean open = true;

    Auction(String item, long start, long reserve, long end, StepRule rule) {
        this.item = item;
        this.start = start;
        this.reserve = reserve;
        this.end = end;
        this.rule = rule;
    }

    long next() { return price == 0 ? start : price + rule.step(price); }

    String bid(String name, long amount) {
        if (name.equals(leader)) return "leading";
        if (amount < next()) return "low";
        price = amount;
        leader = name;
        answer();
        return "ok";
    }

    String autoBid(String name, long limit) {
        if (limit < next()) return "low";
        limits.put(name, limit);
        answer();
        return "ok";
    }

    boolean stop(String name) { return limits.remove(name) != null; }

    boolean isSold() { return price >= reserve; }

    private void answer() {
        for (String name = whoAnswers(); name != null; name = whoAnswers()) {
            price = next();
            leader = name;
        }
    }

    private String whoAnswers() {
        long need = next();
        for (var entry : limits.entrySet())
            if (entry.getValue() >= need && !entry.getKey().equals(leader)) return entry.getKey();
        return null;
    }
}

class AuctionHouse {
    private final Clock clock;
    private final Watcher watcher;
    private final long extra;
    private final Map<String, Auction> auctions = new LinkedHashMap<>();

    AuctionHouse(Clock clock, Watcher watcher, long extra) {
        this.clock = clock;
        this.watcher = watcher;
        this.extra = extra;
    }

    boolean open(String item, long start, long reserve, long minutes, StepRule rule) {
        return auctions.putIfAbsent(item, new Auction(item, start, reserve, clock.now() + minutes, rule)) == null;
    }

    long next(String item) { return auctions.containsKey(item) ? auctions.get(item).next() : 0; }

    long price(String item) { return auctions.containsKey(item) ? auctions.get(item).price : 0; }

    String leader(String item) { return auctions.containsKey(item) ? auctions.get(item).leader : "-"; }

    long ends(String item) { return auctions.containsKey(item) ? auctions.get(item).end : 0; }

    String bid(String item, String name, long amount) { return run(item, a -> a.bid(name, amount)); }

    String autoBid(String item, String name, long limit) { return run(item, a -> a.autoBid(name, limit)); }

    boolean stop(String item, String name) { return auctions.containsKey(item) && auctions.get(item).stop(name); }

    int closeEnded() {
        long now = clock.now();
        List<Auction> ended = new ArrayList<>();
        for (Auction a : auctions.values()) if (a.open && a.end <= now) ended.add(a);
        ended.sort(Comparator.comparingLong(a -> a.end));
        for (Auction a : ended) {
            a.open = false;
            if (a.isSold()) watcher.sold(a.item, a.leader, a.price);
            else watcher.unsold(a.item);
        }
        return ended.size();
    }

    private String run(String item, java.util.function.Function<Auction, String> act) {
        long now = clock.now();
        Auction auction = auctions.get(item);
        if (auction == null) return "unknown";
        if (now >= auction.end) return "closed";
        String before = auction.leader;
        String word = act.apply(auction);
        if (word.equals("ok")) {
            if (!before.equals("-") && !before.equals(auction.leader)) watcher.outbid(item, before, auction.price);
            auction.end = Math.max(auction.end, now + extra);
        }
        return word;
    }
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
