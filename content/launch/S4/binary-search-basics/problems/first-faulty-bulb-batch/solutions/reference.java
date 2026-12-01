import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            String s = in.next();
            // Invariant: every batch left of lo is G; ans is the leftmost B seen so far (0-based), or -1.
            int lo = 0, hi = n - 1;
            int ans = -1;
            while (lo <= hi) {
                int mid = lo + (hi - lo) / 2;  // viz: look
                if (s.charAt(mid) == 'B') {
                    ans = mid;  // a B: the first B is here or to the left
                    hi = mid - 1;
                } else {
                    lo = mid + 1;  // a G: every batch up to mid is G
                }
            }
            out.append(ans >= 0 ? ans + 1 : -1).append('\n');  // viz: answer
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
