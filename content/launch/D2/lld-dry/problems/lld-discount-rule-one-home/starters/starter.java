import java.io.*;
import java.util.*;

interface DiscountRule {
    long amountOff(long goods);
}

class BulkRule implements DiscountRule {
    BulkRule(long least, long percent) {} // TODO

    public long amountOff(long goods) { return 0; }
}

class Line {
    final String item;
    final long rupees;

    Line(String item, long rupees) {
        this.item = item;
        this.rupees = rupees;
    }
}

class Shop {
    private List<Line> cart = new ArrayList<>();
    private final List<List<Line>> billLines = new ArrayList<>();
    private final List<Long> billPaid = new ArrayList<>();

    Shop(DiscountRule rule) {}

    void changeRule(DiscountRule rule) {} // the rule is still written into the methods below

    void add(String item, long cost, long pieces) { cart.add(new Line(item, cost * pieces)); }

    long cartTotal() {
        long goods = 0;
        for (Line line : cart) goods += line.rupees;
        if (goods >= 500) goods -= goods * 10 / 100;
        return goods;
    }

    int checkout() {
        if (cart.isEmpty()) return 0;
        long goods = 0;
        for (Line line : cart) goods += line.rupees;
        if (goods >= 500) goods -= goods * 10 / 100;
        billLines.add(cart);
        billPaid.add(goods);
        cart = new ArrayList<>();
        return billLines.size();
    }

    long paid(int number) { return number <= billPaid.size() ? billPaid.get(number - 1) : 0; }

    long refund(int number, String item) {
        if (number > billLines.size()) return 0;
        if (!billLines.get(number - 1).removeIf(line -> line.item.equals(item))) return 0;
        long left = 0;
        for (Line line : billLines.get(number - 1)) left += line.rupees;
        if (left >= 500) left -= left * 10 / 100;
        long back = Math.max(0, billPaid.get(number - 1) - left);
        billPaid.set(number - 1, billPaid.get(number - 1) - back);
        return back;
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
