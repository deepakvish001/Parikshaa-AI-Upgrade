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
            // First true: the smallest i in [max(0, k - b), min(a, k)] with B[k - i - 1] <= A[i].
            // i = min(a, k) is always good (A has no next stub, or B gives none), so it is the default ans.
            int lo = Math.max(0, k - b), hi = Math.min(a, k) - 1, ans = Math.min(a, k);
            while (lo <= hi) {
                int mid = lo + (hi - lo) / 2;
                int j = k - mid;
                if (B[j - 1] <= A[mid]) {   // viz: probe
                    ans = mid;
                    hi = mid - 1;
                } else {
                    lo = mid + 1;
                }
            }
            int i = ans, j = k - i;
            long win = 0;
            if (i > 0) win = A[i - 1];
            if (j > 0 && B[j - 1] > win) win = B[j - 1];
            out.append(win).append('\n');   // viz: answer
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
