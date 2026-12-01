import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        long[] c = new long[n + 1];   // c[1..n]; c[0] is not a day
        for (int i = 1; i <= n; i++) c[i] = in.nextLong();
        // stock[i] = c[1] + ... + c[i], the stock at the end of day i
        // p2[i] = stock[1] + ... + stock[i], the stock-days of days 1..i
        long[] stock = new long[n + 1], p2 = new long[n + 1];
        for (int i = 1; i <= n; i++) {
            stock[i] = stock[i - 1] + c[i];
            p2[i] = p2[i - 1] + stock[i];   // viz: day
        }
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            int l = in.nextInt(), r = in.nextInt();
            long ans = p2[r] - p2[l - 1];
            out.append(ans).append('\n');   // viz: query
        }
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
