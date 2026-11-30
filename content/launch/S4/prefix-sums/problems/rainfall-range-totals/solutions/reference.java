import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        // a[1..n] are the days; a[0] is unused, so day i is a[i].
        long[] a = new long[n + 1];
        long[] pre = new long[n + 1];
        for (int i = 1; i <= n; i++) a[i] = in.nextLong();
        // pre[i] = litres of days 1..i. A total can reach 10^5 * 10^9 = 10^14, so long.
        for (int i = 1; i <= n; i++) {
            pre[i] = pre[i - 1] + a[i];   // viz: build
        }
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < q; k++) {
            int l = in.nextInt(), r = in.nextInt();
            long total = pre[r] - pre[l - 1];
            out.append(total).append('\n');   // viz: answer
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
