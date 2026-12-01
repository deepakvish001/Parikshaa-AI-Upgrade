import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        // Places are 1-based: a[1..n], a[0] is unused.
        int[] a = new int[n + 1];
        for (int i = 1; i <= n; i++) a[i] = in.nextInt();
        // Before the gap every place holds its own number, a[i] = i. From the gap on, every number
        // is shifted by 1, a[i] = i + 1. Find the first place with a[i] != i in [lo, hi].
        // If no place is shifted, the missing number is n + 1, so ans starts there.
        int lo = 1, hi = n;
        int ans = n + 1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;  // viz: mid
            if (a[mid] != mid) {
                ans = mid;
                hi = mid - 1;  // viz: shifted
            } else {
                lo = mid + 1;  // viz: inplace
            }
        }
        // The first shifted place is ans, so the number ans is the one that is not in the list.
        System.out.println(ans);  // viz: found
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
