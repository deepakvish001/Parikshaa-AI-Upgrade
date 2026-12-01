import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        // Markers are 1-based: h[1..n], h[0] is unused.
        long[] h = new long[n + 1];
        for (int i = 1; i <= n; i++) h[i] = in.nextLong();
        // "The road goes down right after marker i" (h[i] > h[i + 1]) is false before the top and
        // true from the top on. Find the first marker where it is true among markers 1..n-1.
        // If none is true, the road rises all the way and the top is marker n, so ans starts at n.
        int lo = 1, hi = n - 1;
        int ans = n;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;  // viz: mid
            // mid <= hi <= n - 1, so h[mid + 1] always exists.
            if (h[mid] > h[mid + 1]) {
                ans = mid;
                hi = mid - 1;  // viz: down
            } else {
                lo = mid + 1;  // viz: up
            }
        }
        System.out.println(ans);  // viz: top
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
