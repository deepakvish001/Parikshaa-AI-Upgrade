import java.io.*;
import java.util.*;

class City {
    final int base, perKm, maxKm, freeFrom;

    City(int base, int perKm, int maxKm, int freeFrom) {
        this.base = base;
        this.perKm = perKm;
        this.maxKm = maxKm;
        this.freeFrom = freeFrom;
    }
}

class DeliveryDesk {
    private static final int LEAST_ORDER = 99;
    private final Map<String, City> cities = new HashMap<>();

    DeliveryDesk() {
        cities.put("pune", new City(20, 5, 12, 500));
        cities.put("nashik", new City(15, 4, 8, 400));
    }

    boolean openCity(String name, int base, int perKm, int maxKm, int freeFrom) {
        if (cities.containsKey(name)) return false;
        cities.put(name, new City(base, perKm, maxKm, freeFrom));
        return true;
    }

    int fee(String city, int total, int km) {
        City rates = cities.get(city);
        if (rates == null || total < LEAST_ORDER) return -1;
        if (km > rates.maxKm) return -1;
        if (total >= rates.freeFrom) return 0;
        return rates.base + rates.perKm * km;
    }
}

// ---- The program around your classes. ----
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        DeliveryDesk first = new DeliveryDesk(), second = new DeliveryDesk();
        for (int q = in.nextInt(); q > 0; q--) {
            String command = in.next();
            DeliveryDesk desk = in.nextInt() == 1 ? first : second;
            String city = in.next();
            int a = in.nextInt(), b = in.nextInt();
            if (command.equals("open")) out.append(desk.openCity(city, a, b, in.nextInt(), in.nextInt()) ? "opened" : "refused");
            else out.append(desk.fee(city, a, b));
            out.append('\n');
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
