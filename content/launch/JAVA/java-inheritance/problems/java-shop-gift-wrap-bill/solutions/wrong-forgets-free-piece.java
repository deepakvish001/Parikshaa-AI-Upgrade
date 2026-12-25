import java.io.*;
import java.util.*;

class Bill {
    private final int price;
    private final int qty;

    Bill(int price, int qty) {
        this.price = price;
        this.qty = qty;
    }

    int total() {
        return price * (qty - qty / 10);
    }

    String summary() {
        return qty + "x" + price;
    }
}

class GiftBill extends Bill {
    private final int wrap;

    GiftBill(int price, int qty, int wrap) {
        super(price, qty);
        this.wrap = wrap;
    }

    @Override
    int total() {
        return Integer.parseInt(super.summary().split("x")[0]) * Integer.parseInt(super.summary().split("x")[1]) + wrap;
    }

    @Override
    String summary() {
        return super.summary() + " gift";
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long day = 0;
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            int kind = in.nextInt(), price = in.nextInt(), qty = in.nextInt();
            Bill b = kind == 1 ? new Bill(price, qty) : new GiftBill(price, qty, in.nextInt());
            int t = b.total();
            day += t;
            out.append(b.summary()).append(" = ").append(t).append('\n');
        }
        out.append(day);
        System.out.println(out);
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
