import java.io.*;
import java.util.*;

interface Zone {
    String name();

    long charge(int grams);
}

class CityZone implements Zone {
    CityZone(String name, long flat) {} // TODO
    public String name() { return ""; }
    public long charge(int grams) { return 0; }
}

class StateZone implements Zone {
    StateZone(String name, long first, long step) {}
    public String name() { return ""; }
    public long charge(int grams) { return 0; }
}

class ShippingDesk {
    boolean addZone(Zone zone) { return false; } // there is no place for it yet
    long charge(String name, int grams) {
        if (name.equals("city")) return grams <= 5000 ? 40 : 80;
        if (name.equals("state")) return 60 + 25 * ((Math.max(grams, 500) - 1) / 500);
        return -1;
    }

    String cheapest(int grams) {
        return charge("city", grams) <= charge("state", grams) ? "city" : "state";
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
