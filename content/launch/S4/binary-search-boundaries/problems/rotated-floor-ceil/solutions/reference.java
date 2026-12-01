import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        // piv = the turn: the first i with a[i] <= a[n - 1] (true at i = n - 1). a[piv] is the lightest chain.
        int lo = 0, hi = n - 1, ans = n - 1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (a[mid] <= a[n - 1]) { ans = mid; hi = mid - 1; }
            else lo = mid + 1;
        }
        int piv = ans;   // viz: turn
        // Heavy run a[0..piv - 1], light run a[piv..n - 1]: both sorted, and every heavy weight > every light weight.
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            long x = in.nextLong();
            // Floor: the last i with a[i] <= x. In the heavy run when it is not empty and a[0] <= x, else in the light run.
            if (piv > 0 && a[0] <= x) { lo = 0; hi = piv - 1; }
            else { lo = piv; hi = n - 1; }
            int f = -1;
            while (lo <= hi) {
                int mid = lo + (hi - lo) / 2;
                if (a[mid] <= x) { f = mid; lo = mid + 1; }
                else hi = mid - 1;
            }
            long fl = f >= 0 ? a[f] : -1;   // viz: floor
            // Ceil: the first i with a[i] >= x. In the light run when x <= a[n - 1], else in the heavy run.
            if (x <= a[n - 1]) { lo = piv; hi = n - 1; }
            else { lo = 0; hi = piv - 1; }
            int c = -1;
            while (lo <= hi) {
                int mid = lo + (hi - lo) / 2;
                if (a[mid] >= x) { c = mid; hi = mid - 1; }
                else lo = mid + 1;
            }
            long ce = c >= 0 ? a[c] : -1;
            out.append(fl).append(' ').append(ce).append('\n');   // viz: ceil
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
