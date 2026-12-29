import java.io.*;
import java.util.*;

interface Tariff {
    long cost(long day, long night);
}

class SlabTariff implements Tariff {
    final long limit, low, high;
    SlabTariff(long limit, long low, long high) {
        this.limit = limit;
        this.low = low;
        this.high = high;
    }

    public long cost(long day, long night) { return 0; } // TODO
}

class FlatTariff implements Tariff {
    final long fixed, rate;
    FlatTariff(long fixed, long rate) {
        this.fixed = fixed;
        this.rate = rate;
    }

    public long cost(long day, long night) { return 0; }
}

class NightTariff implements Tariff {
    final long dayRate, nightRate;
    NightTariff(long dayRate, long nightRate) {
        this.dayRate = dayRate;
        this.nightRate = nightRate;
    }

    public long cost(long day, long night) { return 0; }
}

class Meter {
    private Tariff tariff;
    private long day = 0, night = 0;
    Meter(Tariff tariff) { this.tariff = tariff; }
    void use(long day, long night) {
        this.day += day;
        this.night += night;
    }

    void switchTo(Tariff tariff) { this.tariff = tariff; } // older units must keep the older tariff
    long due() {
        long units = day + night;
        if (tariff instanceof SlabTariff) {
            SlabTariff t = (SlabTariff) tariff;
            if (units <= t.limit) return units * t.low;
            return t.limit * t.low + (units - t.limit) * t.high;
        }
        if (tariff instanceof FlatTariff) {
            FlatTariff t = (FlatTariff) tariff;
            return t.fixed + units * t.rate;
        }
        if (tariff instanceof NightTariff) {
            NightTariff t = (NightTariff) tariff;
            return day * t.dayRate + night * t.nightRate;
        }
        return 0;
    }
}

// ---- The program around your classes. ----
class SolarTariff implements Tariff {
    private final long free, rate;

    SolarTariff(long free, long rate) {
        this.free = free;
        this.rate = rate;
    }

    public long cost(long day, long night) { return (Math.max(0, day - free) + night) * rate; }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Map<String, Tariff> tariffs = new HashMap<>();
        Map<String, Meter> meters = new HashMap<>();
        for (int q = in.nextInt(); q > 0; q--) {
            String name = in.next(), who = in.next();
            switch (name) {
                case "slab" -> tariffs.put(who, new SlabTariff(in.nextLong(), in.nextLong(), in.nextLong()));
                case "flat" -> tariffs.put(who, new FlatTariff(in.nextLong(), in.nextLong()));
                case "night" -> tariffs.put(who, new NightTariff(in.nextLong(), in.nextLong()));
                case "solar" -> tariffs.put(who, new SolarTariff(in.nextLong(), in.nextLong()));
                case "meter" -> meters.put(who, new Meter(tariffs.get(in.next())));
                case "use" -> meters.get(who).use(in.nextLong(), in.nextLong());
                case "switch" -> meters.get(who).switchTo(tariffs.get(in.next()));
                default -> out.append(meters.get(who).due()).append('\n');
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
