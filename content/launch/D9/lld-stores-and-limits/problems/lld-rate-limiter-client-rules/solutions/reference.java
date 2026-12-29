import java.io.*;
import java.util.*;

interface Meter {
    boolean tryTake(long now);
}

interface Rule {
    Meter newMeter();
}

class FixedWindow implements Rule {
    private final int limit;
    private final long length;

    FixedWindow(int limit, long length) {
        this.limit = limit;
        this.length = length;
    }

    public Meter newMeter() {
        return new Meter() {
            private long window = 0;
            private int used = 0;

            public boolean tryTake(long now) {
                if (now / length != window) {
                    window = now / length;
                    used = 0;
                }
                if (used == limit) return false;
                used++;
                return true;
            }
        };
    }
}

class SlidingLog implements Rule {
    private final int limit;
    private final long length;

    SlidingLog(int limit, long length) {
        this.limit = limit;
        this.length = length;
    }

    public Meter newMeter() {
        return new Meter() {
            private final Deque<Long> log = new ArrayDeque<>();

            public boolean tryTake(long now) {
                while (!log.isEmpty() && log.peekFirst() <= now - length) log.pollFirst();
                if (log.size() >= limit) return false;
                log.addLast(now);
                return true;
            }
        };
    }
}

class TokenBucket implements Rule {
    private final int size;
    private final long every;

    TokenBucket(int size, long every) {
        this.size = size;
        this.every = every;
    }

    public Meter newMeter() {
        return new Meter() {
            private long tokens = size, last = 0;

            public boolean tryTake(long now) {
                tokens = Math.min(size, tokens + now / every - last / every);
                last = now;
                if (tokens == 0) return false;
                tokens--;
                return true;
            }
        };
    }
}

class RateLimiter {
    private final Rule defaultRule;
    private final Map<String, Rule> own = new HashMap<>();
    private final Map<String, Meter> meters = new HashMap<>();
    private final Map<String, Integer> refused = new HashMap<>();

    RateLimiter(Rule defaultRule) { this.defaultRule = defaultRule; }

    boolean allow(String client, long now) {
        Meter meter = meters.computeIfAbsent(client, c -> own.getOrDefault(c, defaultRule).newMeter());
        boolean ok = meter.tryTake(now);
        if (!ok) refused.merge(client, 1, Integer::sum);
        return ok;
    }

    void setRule(String client, Rule rule) {
        own.put(client, rule);
        meters.remove(client);
    }

    boolean clearRule(String client) {
        if (own.remove(client) == null) return false;
        meters.remove(client);
        return true;
    }

    int denied(String client) { return refused.getOrDefault(client, 0); }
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
