import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        // The turn t: the index just after the only drop a[i - 1] > a[i], or 0 when there is no drop.
        // With repeated prices a binary search cannot find it faster than O(n) in the worst case,
        // so we walk the list once, before the questions.
        int t = 0;
        for (int i = 1; i < n; i++) {
            if (a[i - 1] > a[i]) {
                t = i;   // viz: turn
                break;
            }
        }
        // Run 1 is a[0..t-1] (prices >= a[0]), run 2 is a[t..n-1] (prices <= a[0]). Both are sorted.
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            long x = in.nextLong();
            int lo, hi;
            if (t > 0 && x >= a[0]) {
                lo = 0;
                hi = t - 1;
            } else {
                lo = t;
                hi = n - 1;
            }
            boolean found = false;
            while (lo <= hi) {
                int mid = lo + (hi - lo) / 2;   // viz: probe
                if (a[mid] == x) {
                    found = true;
                    break;
                }
                if (a[mid] < x) lo = mid + 1;
                else hi = mid - 1;
            }
            out.append(found ? "YES\n" : "NO\n");   // viz: answer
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
