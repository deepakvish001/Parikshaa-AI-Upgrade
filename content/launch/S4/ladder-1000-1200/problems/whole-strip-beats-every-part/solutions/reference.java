import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            long[] a = new long[n];
            long total = 0;
            for (int i = 0; i < n; i++) {
                a[i] = in.nextLong();
                total += a[i];
            }
            // Every block except the whole strip lies inside a[0..n-2] or inside a[1..n-1].
            long best = a[0];
            for (int pass = 0; pass < 2; pass++) {
                int lo = (pass == 0) ? 0 : 1, hi = (pass == 0) ? n - 2 : n - 1;
                long cur = 0;
                for (int i = lo; i <= hi; i++) {
                    cur = Math.max(a[i], cur + a[i]);  // the best block that ends at plot i
                    best = Math.max(best, cur);  // viz: step
                }
            }
            out.append(total > best ? "YES\n" : "NO\n");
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
