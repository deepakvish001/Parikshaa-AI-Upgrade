import java.io.*;
import java.util.*;

interface Discount {
    long amountOff(long total);
}

class FlatOff implements Discount {
    private final long amount, least;

    FlatOff(long amount, long least) {
        this.amount = amount;
        this.least = least;
    }

    public long amountOff(long total) { return total >= least ? amount : 0; }
}

class PercentOff implements Discount {
    private final long percent, cap;

    PercentOff(long percent, long cap) {
        this.percent = percent;
        this.cap = cap;
    }

    public long amountOff(long total) { return Math.min(cap, total * percent / 100); }
}

class Bill {
    private long total = 0;
    private final List<Discount> discounts = new ArrayList<>();

    void addItem(long price, long quantity) { total += price * quantity; }

    void addDiscount(Discount discount) { discounts.add(discount); }

    long total() { return total; }

    long payable() {
        long off = 0;
        for (Discount d : discounts) off += d.amountOff(total);
        return Math.max(0, total - off);
    }
}

// ---- The program around your classes. ----
class RoundDown implements Discount {
    private final long step;

    RoundDown(long step) { this.step = step; }

    public long amountOff(long total) { return total % step; }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Bill bill = new Bill();
        for (int q = in.nextInt(); q > 0; q--) {
            switch (in.next()) {
                case "new" -> bill = new Bill();
                case "item" -> bill.addItem(in.nextLong(), in.nextLong());
                case "flat" -> bill.addDiscount(new FlatOff(in.nextLong(), in.nextLong()));
                case "percent" -> bill.addDiscount(new PercentOff(in.nextLong(), in.nextLong()));
                case "round" -> bill.addDiscount(new RoundDown(in.nextLong()));
                case "total" -> out.append(bill.total()).append('\n');
                default -> out.append(bill.payable()).append('\n');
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
