import java.io.*;
import java.util.*;

public class Main {
    // Bug: finds the turn with the distinct-values trick, "first index whose price is below a[0]".
    // With repeats, run 2 can hold prices equal to a[0], so the test is not monotone (true, then
    // false again) and on a list like 50 50 70 50 50 it finds no turn at all.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        int lo = 1, hi = n - 1, t = 0;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (a[mid] < a[0]) {
                t = mid;
                hi = mid - 1;
            } else lo = mid + 1;
        }
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            long x = in.nextLong();
            if (t > 0 && x >= a[0]) {
                lo = 0;
                hi = t - 1;
            } else {
                lo = t;
                hi = n - 1;
            }
            boolean found = false;
            while (lo <= hi) {
                int mid = lo + (hi - lo) / 2;
                if (a[mid] == x) {
                    found = true;
                    break;
                }
                if (a[mid] < x) lo = mid + 1;
                else hi = mid - 1;
            }
            out.append(found ? "YES\n" : "NO\n");
        }
        System.out.print(out);
    }
}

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
