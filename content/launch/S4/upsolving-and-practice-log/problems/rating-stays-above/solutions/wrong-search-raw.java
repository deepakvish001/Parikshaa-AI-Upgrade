import java.io.*;
import java.util.*;

// Bug: runs the first-true binary search on the raw ratings instead of the suffix minimums.
// The ratings go up and down, so "rating[mid] >= t" is not false...false true...true, and the
// search can land anywhere.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] rating = new int[n + 1];
        for (int i = 1; i <= n; i++) rating[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            int t = in.nextInt();
            int lo = 1, hi = n, ans = -1;
            while (lo <= hi) {
                int mid = lo + (hi - lo) / 2;
                if (rating[mid] >= t) { ans = mid; hi = mid - 1; }
                else lo = mid + 1;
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
}
