import java.io.*;
import java.util.*;

interface Discount {
    long amountOff(long total);
}

class FlatOff implements Discount {
    FlatOff(long amount, long least) {} // TODO

    public long amountOff(long total) { return 0; }
}

class PercentOff implements Discount {
    PercentOff(long percent, long cap) {} // TODO

    public long amountOff(long total) { return 0; }
}

class Bill {
    void addItem(long price, long quantity) {} // TODO

    void addDiscount(Discount discount) {}

    long total() { return 0; }

    long payable() { return 0; }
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
