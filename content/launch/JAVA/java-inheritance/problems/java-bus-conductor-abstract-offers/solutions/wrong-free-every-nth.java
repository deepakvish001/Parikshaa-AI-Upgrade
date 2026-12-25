import java.io.*;
import java.util.*;

abstract class Offer {
    protected final int price;

    Offer(int price) {
        this.price = price;
    }

    abstract String name();

    abstract int payable(int qty);

    int saving(int qty) {
        return price * qty - payable(qty);
    }
}

class FlatOff extends Offer {
    private final int off;

    FlatOff(int price, int off) {
        super(price);
        this.off = off;
    }

    String name() {
        return "flat";
    }

    int payable(int qty) {
        return Math.max(0, price * qty - off);
    }
}

class FreePacket extends Offer {
    private final int n;

    FreePacket(int price, int n) {
        super(price);
        this.n = n;
    }

    String name() {
        return "free";
    }

    int payable(int qty) {
        return price * (qty - qty / Math.max(n, 1));
    }
}

class BulkOff extends Offer {
    private final int min;
    private final int pct;

    BulkOff(int price, int min, int pct) {
        super(price);
        this.min = min;
        this.pct = pct;
    }

    String name() {
        return "bulk";
    }

    int payable(int qty) {
        int total = price * qty;
        return qty >= min ? total * (100 - pct) / 100 : total;
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int price = in.nextInt(), off = in.nextInt(), n = in.nextInt(), min = in.nextInt(), pct = in.nextInt();
        Offer[] offers = {new FlatOff(price, off), new FreePacket(price, n), new BulkOff(price, min, pct)};
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            int qty = in.nextInt();
            Offer best = offers[0];
            for (Offer o : offers) {
                if (o.payable(qty) < best.payable(qty)) best = o;
            }
            out.append(best.name()).append(' ').append(best.payable(qty)).append(' ').append(best.saving(qty)).append('\n');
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
