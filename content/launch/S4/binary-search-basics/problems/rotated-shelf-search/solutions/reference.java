import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        // piv = index of the smallest number: the first i with a[i] <= a[n - 1] (true at i = n - 1).
        int lo = 0, hi = n - 1, ans = n - 1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (a[mid] <= a[n - 1]) { ans = mid; hi = mid - 1; }
            else lo = mid + 1;
        }
        int piv = ans;   // viz: pivot
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            long x = in.nextLong();
            // Sorted place s is sheet index (s + piv) % n: the plain search template over s = 0..n - 1.
            lo = 0;
            hi = n - 1;
            int pos = -1;
            while (lo <= hi) {
                int mid = lo + (hi - lo) / 2;
                int idx = (mid + piv) % n;
                if (a[idx] == x) {   // viz: probe
                    pos = idx + 1;
                    break;
                }
                if (a[idx] < x) lo = mid + 1;
                else hi = mid - 1;
            }
            out.append(pos).append('\n');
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
