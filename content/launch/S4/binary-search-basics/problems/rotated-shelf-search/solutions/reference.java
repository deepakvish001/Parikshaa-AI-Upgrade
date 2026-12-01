import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        // piv = index of the smallest number: the first i with a[i] <= a[n - 1] (true at i = n - 1).
        int lo = 0, hi = n - 1;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (a[mid] <= a[n - 1]) hi = mid;
            else lo = mid + 1;
        }
        int piv = lo;   // viz: pivot
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            long x = in.nextLong();
            // Sorted place s is sheet index (s + piv) % n. Find the first place s with value >= x.
            lo = 0;
            hi = n;
            while (lo < hi) {
                int mid = lo + (hi - lo) / 2;
                int idx = (mid + piv) % n;
                if (a[idx] >= x) {   // viz: probe
                    hi = mid;
                } else {
                    lo = mid + 1;
                }
            }
            int ans = -1;
            if (lo < n && a[(lo + piv) % n] == x) ans = (lo + piv) % n + 1;
            out.append(ans).append('\n');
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
