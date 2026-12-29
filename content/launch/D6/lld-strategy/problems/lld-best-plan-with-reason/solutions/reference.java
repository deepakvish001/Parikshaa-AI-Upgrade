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
    private final int perMinute, perGig;

    PayPerUse(int perMinute, int perGig) {
        this.perMinute = perMinute;
        this.perGig = perGig;
    }

    public Quote quote(Usage usage) {
        int price = usage.minutes * perMinute + usage.gigs * perGig;
        return new Quote(price, "counted " + usage.minutes + " minutes and " + usage.gigs + " gb");
    }
}

class Pack implements Plan {
    private final int price, minutes, gigs;

    Pack(int price, int minutes, int gigs) {
        this.price = price;
        this.minutes = minutes;
        this.gigs = gigs;
    }

    public Quote quote(Usage usage) {
        if (usage.minutes > minutes || usage.gigs > gigs) return null;
        return new Quote(price, "unused " + (minutes - usage.minutes) + " minutes and " + (gigs - usage.gigs) + " gb");
    }
}

class Adviser {
    private final Map<String, Plan> plans = new LinkedHashMap<>();

    boolean add(String name, Plan plan) { return plans.putIfAbsent(name, plan) == null; }

    boolean remove(String name) { return plans.remove(name) != null; }

    String advise(Usage usage) {
        String winner = "";
        Quote best = null;
        for (Map.Entry<String, Plan> entry : plans.entrySet()) {
            Quote quote = entry.getValue().quote(usage);
            if (quote != null && (best == null || quote.price < best.price)) {
                winner = entry.getKey();
                best = quote;
            }
        }
        return best == null ? "none" : winner + " " + best.price + " " + best.reason;
    }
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
