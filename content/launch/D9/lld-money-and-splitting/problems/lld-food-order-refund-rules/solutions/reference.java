import java.io.*;
import java.util.*;

interface DeliveryFee {
    long fee(long food, long km);
}

interface RefundRule {
    long refund(String stage, long food, long fee);
}

class DistanceFee implements DeliveryFee {
    private final long perKm, freeFrom;

    DistanceFee(long perKm, long freeFrom) {
        this.perKm = perKm;
        this.freeFrom = freeFrom;
    }

    public long fee(long food, long km) { return food >= freeFrom ? 0 : km * perKm; }
}

class StageRefund implements RefundRule {
    private final long percent;

    StageRefund(long percent) { this.percent = percent; }

    public long refund(String stage, long food, long fee) {
        return switch (stage) {
            case "placed" -> food + fee;
            case "cooking" -> fee + food * percent / 100;
            default -> 0;
        };
    }
}

class Restaurant {
    final String name;
    final long km;
    private final Map<String, Long> menu = new HashMap<>();

    Restaurant(String name, long km) {
        this.name = name;
        this.km = km;
    }

    void setDish(String dish, long price) { menu.put(dish, price); }

    boolean removeDish(String dish) { return menu.remove(dish) != null; }

    boolean has(String dish) { return menu.containsKey(dish); }

    long price(String dish) { return menu.getOrDefault(dish, 0L); }
}

class Cart {
    final Restaurant restaurant;
    private final Map<String, Long> quantities = new HashMap<>();

    Cart(Restaurant restaurant) { this.restaurant = restaurant; }

    void add(String dish, long quantity) { quantities.merge(dish, quantity, Long::sum); }

    long total() {
        long sum = 0;
        for (var line : quantities.entrySet()) sum += restaurant.price(line.getKey()) * line.getValue();
        return sum;
    }

    boolean canBePlaced() { return quantities.keySet().stream().allMatch(restaurant::has); }
}

class Order {
    private final long food, fee;
    private final RefundRule rule;
    String stage = "placed";
    String rider = null;
    long refunded = 0;

    Order(long food, long fee, RefundRule rule) {
        this.food = food;
        this.fee = fee;
        this.rule = rule;
    }

    long bill() { return food + fee; }

    boolean move(String before, String after) {
        if (!stage.equals(before)) return false;
        stage = after;
        return true;
    }

    long cancel() {
        if (stage.equals("delivered") || stage.equals("cancelled")) return -1;
        refunded = Math.min(bill(), rule.refund(stage, food, fee));
        stage = "cancelled";
        return refunded;
    }
}

class FoodApp {
    private DeliveryFee fee;
    private RefundRule rule;
    private final Map<String, Restaurant> restaurants = new HashMap<>();
    private final Map<String, Cart> carts = new HashMap<>();
    private final List<Order> orders = new ArrayList<>();
    private final Set<String> riders = new HashSet<>();
    private final Deque<String> free = new ArrayDeque<>();

    FoodApp(DeliveryFee fee, RefundRule rule) {
        this.fee = fee;
        this.rule = rule;
    }

    boolean addRestaurant(Restaurant restaurant) { return restaurants.putIfAbsent(restaurant.name, restaurant) == null; }

    boolean addRider(String name) { return riders.add(name) && free.add(name); }

    void setFee(DeliveryFee fee) { this.fee = fee; }

    void setRule(RefundRule rule) { this.rule = rule; }

    String addToCart(String customer, String restaurant, String dish, long quantity) {
        Restaurant from = restaurants.get(restaurant);
        if (from == null || !from.has(dish)) return "no_dish";
        Cart cart = carts.computeIfAbsent(customer, c -> new Cart(from));
        if (cart.restaurant != from) return "other_restaurant";
        cart.add(dish, quantity);
        return "ok";
    }

    long cartTotal(String customer) {
        Cart cart = carts.get(customer);
        return cart == null ? 0 : cart.total();
    }

    void clearCart(String customer) { carts.remove(customer); }

    int place(String customer) {
        Cart cart = carts.get(customer);
        if (cart == null || !cart.canBePlaced()) return 0;
        long food = cart.total();
        orders.add(new Order(food, fee.fee(food, cart.restaurant.km), rule));
        clearCart(customer);
        return orders.size();
    }

    boolean cook(int id) { return known(id) && order(id).move("placed", "cooking"); }

    String pickUp(int id) {
        if (!known(id) || free.isEmpty() || !order(id).move("cooking", "onway")) return "-";
        order(id).rider = free.poll();
        return order(id).rider;
    }

    boolean deliver(int id) {
        if (!known(id) || !order(id).move("onway", "delivered")) return false;
        release(order(id));
        return true;
    }

    long cancel(int id) {
        if (!known(id)) return -1;
        long back = order(id).cancel();
        release(order(id));
        return back;
    }

    String status(int id) { return known(id) ? order(id).stage : "unknown"; }

    long bill(int id) { return known(id) ? order(id).bill() : 0; }

    long earned() {
        long sum = 0;
        for (Order o : orders) sum += o.bill() - o.refunded;
        return sum;
    }

    private boolean known(int id) { return 1 <= id && id <= orders.size(); }

    private Order order(int id) { return orders.get(id - 1); }

    private void release(Order order) {
        if (order.rider != null) free.add(order.rider);
        order.rider = null;
    }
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
