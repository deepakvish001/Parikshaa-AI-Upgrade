import java.io.*;
import java.util.*;

interface DeliveryFee {
    long fee(long food, long km);
}

interface RefundRule {
    long refund(String stage, long food, long fee);
}

class DistanceFee implements DeliveryFee {
    DistanceFee(long perKm, long freeFrom) {} // TODO

    public long fee(long food, long km) { return 0; }
}

class StageRefund implements RefundRule {
    StageRefund(long percent) {}

    public long refund(String stage, long food, long fee) { return 0; }
}

class Restaurant {
    Restaurant(String name, long km) {}

    void setDish(String dish, long price) {}

    boolean removeDish(String dish) { return false; }
}

class FoodApp {
    FoodApp(DeliveryFee fee, RefundRule rule) {}

    boolean addRestaurant(Restaurant restaurant) { return false; }

    boolean addRider(String name) { return false; }

    void setFee(DeliveryFee fee) {}

    void setRule(RefundRule rule) {}

    String addToCart(String customer, String restaurant, String dish, long quantity) { return ""; }

    long cartTotal(String customer) { return 0; }

    void clearCart(String customer) {}

    int place(String customer) { return 0; }

    boolean cook(int id) { return false; }

    String pickUp(int id) { return ""; }

    boolean deliver(int id) { return false; }

    long cancel(int id) { return 0; }

    String status(int id) { return ""; }

    long bill(int id) { return 0; }

    long earned() { return 0; }
}

// ---- The program around your classes. ----
class FlatFee implements DeliveryFee {
    private final long rupees;

    FlatFee(long rupees) { this.rupees = rupees; }

    public long fee(long food, long km) { return rupees; }
}

class KindRefund implements RefundRule {
    private final long extra;

    KindRefund(long extra) { this.extra = extra; }

    public long refund(String stage, long food, long fee) { return food + fee + extra; }
}

public class Main {
    static String word(boolean done) { return done ? "ok" : "no"; }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        int q = in.nextInt();
        FoodApp app = new FoodApp(new DistanceFee(in.nextLong(), in.nextLong()), new StageRefund(in.nextLong()));
        Map<String, Restaurant> places = new HashMap<>();
        for (; q > 0; q--) {
            Object answer = null;
            switch (in.next()) {
                case "restaurant" -> {
                    String name = in.next();
                    Restaurant place = new Restaurant(name, in.nextLong());
                    places.putIfAbsent(name, place);
                    answer = word(app.addRestaurant(place));
                }
                case "rider" -> answer = word(app.addRider(in.next()));
                case "dish" -> places.get(in.next()).setDish(in.next(), in.nextLong());
                case "undish" -> answer = word(places.get(in.next()).removeDish(in.next()));
                case "add" -> answer = app.addToCart(in.next(), in.next(), in.next(), in.nextLong());
                case "total" -> answer = app.cartTotal(in.next());
                case "clear" -> app.clearCart(in.next());
                case "place" -> answer = app.place(in.next());
                case "flatfee" -> app.setFee(new FlatFee(in.nextLong()));
                case "rule" -> app.setRule(new StageRefund(in.nextLong()));
                case "kind" -> app.setRule(new KindRefund(in.nextLong()));
                case "earned" -> answer = app.earned();
                case "cook" -> answer = word(app.cook(in.nextInt()));
                case "pickup" -> answer = app.pickUp(in.nextInt());
                case "deliver" -> answer = word(app.deliver(in.nextInt()));
                case "cancel" -> answer = app.cancel(in.nextInt());
                case "status" -> answer = app.status(in.nextInt());
                default -> answer = app.bill(in.nextInt());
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
