import java.io.*;
import java.util.*;

interface Zone {
    String name();

    long charge(int grams);
}

class CityZone implements Zone {
    private final String name;
    private final long flat;

    CityZone(String name, long flat) {
        this.name = name;
        this.flat = flat;
    }

    public String name() { return name; }

    public long charge(int grams) { return grams <= 5000 ? flat : 2 * flat; }
}

class StateZone implements Zone {
    private final String name;
    private final long first, step;

    StateZone(String name, long first, long step) {
        this.name = name;
        this.first = first;
        this.step = step;
    }

    public String name() { return name; }

    public long charge(int grams) { return first + step * ((Math.max(grams, 500) - 1) / 500); }
}

class ShippingDesk {
    private final Map<String, Zone> zones = new LinkedHashMap<>(); // in the order of adding

    boolean addZone(Zone zone) { return zones.putIfAbsent(zone.name(), zone) == null; }

    long charge(String name, int grams) {
        Zone zone = zones.get(name);
        return zone == null ? -1 : zone.charge(grams);
    }

    String cheapest(int grams) {
        String best = "none";
        long least = Long.MAX_VALUE;
        for (Zone zone : zones.values()) {
            long price = zone.charge(grams);
            if (price < least) {
                least = price;
                best = zone.name();
            }
        }
        return best;
    }
}

// ---- The program around your classes. ----
class HillZone implements Zone {
    static long rain = 0;
    private final String name;
    private final long rate;

    HillZone(String name, long rate) {
        this.name = name;
        this.rate = rate;
    }

    public String name() { return name; }

    public long charge(int grams) { return rate * ((grams + 999) / 1000) + rain; }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        ShippingDesk desk = new ShippingDesk();
        for (int q = in.nextInt(); q > 0; q--) {
            switch (in.next()) {
                case "new" -> desk = new ShippingDesk();
                case "rain" -> HillZone.rain = in.nextLong();
                case "city" -> out.append(desk.addZone(new CityZone(in.next(), in.nextLong())) ? "yes\n" : "no\n");
                case "state" -> out.append(desk.addZone(new StateZone(in.next(), in.nextLong(), in.nextLong())) ? "yes\n" : "no\n");
                case "hill" -> out.append(desk.addZone(new HillZone(in.next(), in.nextLong())) ? "yes\n" : "no\n");
                case "charge" -> out.append(desk.charge(in.next(), in.nextInt())).append('\n');
                default -> out.append(desk.cheapest(in.nextInt())).append('\n');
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
