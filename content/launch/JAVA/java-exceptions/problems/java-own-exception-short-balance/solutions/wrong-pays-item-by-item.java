import java.io.*;
import java.util.*;

class ShortBalanceException extends Exception {
    private final long shortBy;
    private final int firstItem;

    ShortBalanceException(long shortBy, int firstItem) {
        super("short by " + shortBy);
        this.shortBy = shortBy;
        this.firstItem = firstItem;
    }

    long getShort() {
        return shortBy;
    }

    int getFirstItem() {
        return firstItem;
    }
}

class Wallet {
    private long balance;

    void add(long x) {
        if (x <= 0) throw new IllegalArgumentException("add a positive amount");
        balance += x;
    }

    void payAll(long[] prices) throws ShortBalanceException {
        for (int i = 0; i < prices.length; i++) {
            if (prices[i] > balance) {
                long rest = -balance;
                for (int j = i; j < prices.length; j++) rest += prices[j];
                throw new ShortBalanceException(rest, i + 1);
            }
            balance -= prices[i];
        }
    }

    long balance() {
        return balance;
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        Wallet wallet = new Wallet();
        StringBuilder out = new StringBuilder();
        for (int t = 0; t < q; t++) {
            int kind = in.nextInt();
            if (kind == 1) {
                long x = in.nextLong();
                try {
                    wallet.add(x);
                    out.append("balance ").append(wallet.balance()).append('\n');
                } catch (IllegalArgumentException e) {
                    out.append("refused\n");
                }
            } else {
                long[] prices = new long[in.nextInt()];
                for (int i = 0; i < prices.length; i++) prices[i] = in.nextLong();
                try {
                    wallet.payAll(prices);
                    out.append("balance ").append(wallet.balance()).append('\n');
                } catch (RuntimeException e) {
                    out.append("unexpected\n");
                } catch (ShortBalanceException e) {
                    out.append("short ").append(e.getShort()).append(" at ").append(e.getFirstItem());
                    out.append(" balance ").append(wallet.balance()).append('\n');
                }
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
