import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long balance = 0;  // up to 3·10^4 · 10^9 = 3·10^13: needs 64 bits
        long bestSpend = 0;
        String bestItem = "NONE";
        for (int k = 0; k < n; k++) {
            String sign = in.next();
            long amount = in.nextLong();
            String item = in.next();
            balance += sign.equals("+") ? amount : -amount;  // viz: money
            if (sign.equals("-") && amount > bestSpend) {  // strict >, so the first biggest spend stays
                bestSpend = amount;
                bestItem = item;  // viz: spend
            }
        }
        System.out.print(balance + "\n" + bestItem + "\n");
    }
}

// Reads words and numbers fast. Make one with In in = new In(); then call in.next(), in.nextInt() or in.nextLong().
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
