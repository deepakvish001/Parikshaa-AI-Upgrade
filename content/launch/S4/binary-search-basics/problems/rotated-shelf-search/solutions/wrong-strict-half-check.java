import java.io.*;
import java.util.*;

public class Main {
    // Bug: the per-question search decides "the left half lo..mid is sorted" with a[lo] < a[mid]. When only
    // 2 numbers are left, lo == mid, so the test is false and it trusts the right half to be sorted even when
    // the turn is between them: on 3 1 it never finds the 1.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            long x = in.nextLong();
            int lo = 0, hi = n - 1, ans = -1;
            while (lo <= hi) {
                int mid = lo + (hi - lo) / 2;
                if (a[mid] == x) {
                    ans = mid + 1;
                    break;
                }
                if (a[lo] < a[mid]) {
                    if (a[lo] <= x && x < a[mid]) hi = mid - 1;
                    else lo = mid + 1;
                } else {
                    if (a[mid] < x && x <= a[hi]) lo = mid + 1;
                    else hi = mid - 1;
                }
            }
            out.append(ans).append('\n');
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
