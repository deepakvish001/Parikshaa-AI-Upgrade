import java.io.*;
import java.util.*;

public class Main {
    // Return the lowest total of the bill.
    static long lowestBill(long[] price, long d) {
        int n = price.length;
        long[] best = new long[n + 1];
        for (int i = 1; i <= n; i++) {
            long low = best[i - 1] + price[i - 1];
            if (i >= 2) low = Math.min(low, best[i - 2] + Math.max(0L, price[i - 2] + price[i - 1] - d));
            if (i >= 3) {
                long a = price[i - 3], b = price[i - 2], c = price[i - 1];
                low = Math.min(low, best[i - 3] + a + b + c - Math.min(a, Math.min(b, c)));
            }
            best[i] = low;  // viz: fill
        }
        return best[n];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long d = in.nextLong();
        long[] price = new long[n];
        for (int i = 0; i < n; i++) price[i] = in.nextLong();
        System.out.println(lowestBill(price, d));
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
