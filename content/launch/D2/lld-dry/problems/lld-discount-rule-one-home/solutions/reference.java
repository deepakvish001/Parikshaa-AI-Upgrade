import java.io.*;
import java.util.*;

interface DiscountRule {
    long amountOff(long goods);
}

class BulkRule implements DiscountRule {
    private final long least, percent;

    BulkRule(long least, long percent) {
        this.least = least;
        this.percent = percent;
    }

    public long amountOff(long goods) { return goods >= least ? goods * percent / 100 : 0; }
}

class Line {
    final String item;
    final long rupees;

    Line(String item, long rupees) {
        this.item = item;
        this.rupees = rupees;
    }

    static long price(List<Line> lines, DiscountRule rule) {
        long goods = 0;
        for (Line line : lines) goods += line.rupees;
        return goods - rule.amountOff(goods);
    }
}

class Bill {
    private final List<Line> lines;
    private final DiscountRule rule;
    private long paid;

    Bill(List<Line> lines, DiscountRule rule) {
        this.lines = lines;
        this.rule = rule;
        this.paid = Line.price(lines, rule);
    }

    long paid() { return paid; }

    long refund(String item) {
        if (!lines.removeIf(line -> line.item.equals(item))) return 0;
        long back = Math.max(0, paid - Line.price(lines, rule));
        paid -= back;
        return back;
    }
}

class Shop {
    private DiscountRule rule;
    private List<Line> cart = new ArrayList<>();
    private final List<Bill> bills = new ArrayList<>();

    Shop(DiscountRule rule) { this.rule = rule; }

    void changeRule(DiscountRule rule) { this.rule = rule; }

    void add(String item, long cost, long pieces) { cart.add(new Line(item, cost * pieces)); }

    long cartTotal() { return Line.price(cart, rule); }

    int checkout() {
        if (cart.isEmpty()) return 0;
        bills.add(new Bill(cart, rule));
        cart = new ArrayList<>();
        return bills.size();
    }

    long paid(int number) { return number <= bills.size() ? bills.get(number - 1).paid() : 0; }

    long refund(int number, String item) {
        return number <= bills.size() ? bills.get(number - 1).refund(item) : 0;
    }
}

// ---- The program around your classes. ----
class FlatRule implements DiscountRule {
    private final long amount;

    FlatRule(long amount) { this.amount = amount; }

    public long amountOff(long goods) { return Math.min(amount, goods); }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Shop shop = new Shop(new BulkRule(500, 10));
        for (int q = in.nextInt(); q > 0; q--) {
            switch (in.next()) {
                case "bulk" -> shop.changeRule(new BulkRule(in.nextLong(), in.nextLong()));
                case "flat" -> shop.changeRule(new FlatRule(in.nextLong()));
                case "add" -> shop.add(in.next(), in.nextLong(), in.nextLong());
                case "cart" -> out.append(shop.cartTotal()).append('\n');
                case "checkout" -> out.append(shop.checkout()).append('\n');
                case "paid" -> out.append(shop.paid(in.nextInt())).append('\n');
                default -> out.append(shop.refund(in.nextInt(), in.next())).append('\n');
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
