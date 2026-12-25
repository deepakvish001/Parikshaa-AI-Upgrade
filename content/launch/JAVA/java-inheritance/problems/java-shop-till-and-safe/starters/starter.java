import java.io.*;
import java.util.*;

class Till {
    protected int cash;
    private int served;

    Till(int opening) {
        cash = opening;
    }

    void take(int a) {
        cash += a;
        served++;
    }

    boolean pay(int a) {
        if (a > cash) return false;
        cash -= a;
        served++;
        return true;
    }

    int cash() {
        return cash;
    }

    int served() {
        return served;
    }
}

// Finish ShopTill: add the safe, lock(int keep), safe() and your own pay(int a).
class ShopTill extends Till {
    ShopTill(int opening) { super(opening); }
    void lock(int keep) {}
    int safe() { return 0; }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        ShopTill shop = new ShopTill(in.nextInt());
        Till till = shop;
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            int op = in.nextInt(), x = in.nextInt();
            if (op == 1) till.take(x);
            else if (op == 2) out.append(till.pay(x) ? "yes " : "no ");
            else shop.lock(x);
            out.append(till.cash()).append(' ').append(shop.safe()).append('\n');
        }
        out.append(till.served());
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
