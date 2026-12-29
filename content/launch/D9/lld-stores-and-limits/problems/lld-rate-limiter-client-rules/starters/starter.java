import java.io.*;
import java.util.*;

interface Meter {
    boolean tryTake(long now);
}

interface Rule {
    Meter newMeter();
}

class FixedWindow implements Rule {
    FixedWindow(int limit, long length) {} // TODO

    public Meter newMeter() { return now -> false; }
}

class SlidingLog implements Rule {
    SlidingLog(int limit, long length) {}

    public Meter newMeter() { return now -> false; }
}

class TokenBucket implements Rule {
    TokenBucket(int size, long every) {}

    public Meter newMeter() { return now -> false; }
}

class RateLimiter {
    RateLimiter(Rule defaultRule) {}

    boolean allow(String client, long now) { return false; }

    void setRule(String client, Rule rule) {}

    boolean clearRule(String client) { return false; }

    int denied(String client) { return 0; }
}

// ---- The program around your classes. ----
class Pause implements Rule {
    private final long gap;

    Pause(long gap) { this.gap = gap; }

    public Meter newMeter() {
        long[] free = {0};
        return now -> {
            if (now < free[0]) return false;
            free[0] = now + gap;
            return true;
        };
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Rule usual = new FixedWindow(2, 10);
        RateLimiter a = new RateLimiter(usual), b = new RateLimiter(usual), limiter = a;
        Map<String, Rule> rules = new HashMap<>();
        for (int q = in.nextInt(); q > 0; q--) {
            String name = in.next(), who = in.next();
            switch (name) {
                case "fixed" -> rules.put(who, new FixedWindow(in.nextInt(), in.nextLong()));
                case "sliding" -> rules.put(who, new SlidingLog(in.nextInt(), in.nextLong()));
                case "bucket" -> rules.put(who, new TokenBucket(in.nextInt(), in.nextLong()));
                case "pause" -> rules.put(who, new Pause(in.nextLong()));
                case "use" -> limiter = who.equals("a") ? a : b;
                case "set" -> limiter.setRule(who, rules.get(in.next()));
                case "clear" -> out.append(limiter.clearRule(who) ? "yes\n" : "no\n");
                case "ask" -> out.append(limiter.allow(who, in.nextLong()) ? "yes\n" : "no\n");
                default -> out.append(limiter.denied(who)).append('\n');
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
