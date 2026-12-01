import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), q = in.nextInt();
        long[] A = new long[n], B = new long[m];
        for (int i = 0; i < n; i++) A[i] = in.nextLong();
        for (int i = 0; i < m; i++) B[i] = in.nextLong();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            int a = in.nextInt(), b = in.nextInt(), k = in.nextInt();
            // i = how many of the k smallest stubs come from gate A; then j = k - i come from gate B.
            // Find the smallest i in [lo, hi] with B[k - i - 1] <= A[i] (true at i = hi).
            int lo = Math.max(0, k - b), hi = Math.min(a, k);
            while (lo < hi) {
                int mid = lo + (hi - lo) / 2;
                int j = k - mid;
                if (B[j - 1] <= A[mid]) {   // viz: probe
                    hi = mid;
                } else {
                    lo = mid + 1;
                }
            }
            int i = lo, j = k - i;
            long ans = 0;
            if (i > 0) ans = A[i - 1];
            if (j > 0 && B[j - 1] > ans) ans = B[j - 1];
            out.append(ans).append('\n');   // viz: answer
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
