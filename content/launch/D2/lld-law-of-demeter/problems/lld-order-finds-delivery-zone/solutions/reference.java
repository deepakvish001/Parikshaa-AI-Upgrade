import java.io.*;
import java.util.*;

interface Zoned {
    int zone();
}

class City implements Zoned {
    private int zone;

    City(int zone) { this.zone = zone; }

    void setZone(int zone) { this.zone = zone; }

    public int zone() { return zone; }
}

class CityHome implements Zoned {
    private final City city;

    CityHome(City city) { this.city = city; }

    public int zone() { return city.zone(); }
}

class Customer implements Zoned {
    private Zoned home;

    void moveTo(Zoned home) { this.home = home; }

    public int zone() { return home == null ? 0 : home.zone(); }
}

class Order {
    private final Zoned buyer;
    private final int price;
    private int shippedZone = 0;

    Order(Zoned buyer, int price) {
        this.buyer = buyer;
        this.price = price;
    }

    int zone() { return shippedZone != 0 ? shippedZone : buyer.zone(); }

    int fee() {
        int zone = zone();
        if (zone == 0) return -1;
        return price >= 1000 && zone <= 2 ? 0 : 30 * zone;
    }

    boolean ship() {
        if (shippedZone != 0) return false;
        shippedZone = buyer.zone();
        return shippedZone != 0;
    }
}

// ---- The program around your classes. ----
class Village implements Zoned {
    private final int number;

    Village(int number) { this.number = number; }

    public int zone() { return number; }
}

class Counter implements Zoned {
    public int zone() { return 1; }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Map<String, City> cities = new HashMap<>();
        Map<String, Customer> customers = new HashMap<>();
        Map<String, Order> orders = new HashMap<>();
        for (int q = in.nextInt(); q > 0; q--) {
            String name = in.next(), id = in.next();
            switch (name) {
                case "city" -> cities.put(id, new City(in.nextInt()));
                case "rezone" -> cities.get(id).setZone(in.nextInt());
                case "customer" -> customers.put(id, new Customer());
                case "home" -> customers.get(id).moveTo(new CityHome(cities.get(in.next())));
                case "village" -> customers.get(id).moveTo(new Village(in.nextInt()));
                case "order" -> orders.put(id, new Order(customers.get(in.next()), in.nextInt()));
                case "counter" -> orders.put(id, new Order(new Counter(), in.nextInt()));
                case "ask" -> out.append(orders.get(id).zone()).append(' ').append(orders.get(id).fee()).append('\n');
                default -> out.append(orders.get(id).ship() ? "yes\n" : "no\n");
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
