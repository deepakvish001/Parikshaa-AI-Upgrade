import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        // fwd[i] = best total of a block that ends at song i, nothing dropped
        // bwd[i] = best total of a block that starts at song i, nothing dropped
        long[] fwd = new long[n], bwd = new long[n];
        fwd[0] = a[0];
        long best = a[0];
        for (int i = 1; i < n; i++) {
            fwd[i] = Math.max(a[i], fwd[i - 1] + a[i]);
            best = Math.max(best, fwd[i]);   // viz: fwd
        }
        bwd[n - 1] = a[n - 1];
        for (int i = n - 2; i >= 0; i--) {
            bwd[i] = Math.max(a[i], bwd[i + 1] + a[i]);   // viz: bwd
        }
        // drop song i: the best block ending at i - 1 joined to the best block starting at i + 1
        for (int i = 1; i + 1 < n; i++) {
            long joined = fwd[i - 1] + bwd[i + 1];
            best = Math.max(best, joined);   // viz: join
        }
        System.out.println(best);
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
