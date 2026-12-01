import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            long x = in.nextLong();
            int k = in.nextInt();
            // The answer is a window a[L..L + k - 1]. First true: the first L in [0, n - k] whose window is at
            // least as good as the window 1 step right, x - a[L] <= a[L + k] - x. L = n - k has no window to its
            // right, so it is the default ans and the search tests 0..n - k - 1.
            int lo = 0, hi = n - k - 1, ans = n - k;
            while (lo <= hi) {
                int mid = lo + (hi - lo) / 2;
                if (x - a[mid] <= a[mid + k] - x) {   // viz: probe
                    ans = mid;
                    hi = mid - 1;
                } else {
                    lo = mid + 1;
                }
            }
            int L = ans;
            for (int i = L; i < L + k; i++) {
                if (i > L) out.append(' ');
                out.append(a[i]);
            }
            out.append('\n');   // viz: answer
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
