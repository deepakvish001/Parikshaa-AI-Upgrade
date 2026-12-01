import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long S = in.nextLong();
        long[] c = new long[n];
        for (int i = 0; i < n; i++) c[i] = in.nextLong();
        // The window is days l..r (0-based). total can reach 2 * 10^14, so long.
        int best = 0, l = 0;
        long total = 0;
        for (int r = 0; r < n; r++) {
            total += c[r];  // grow: day r joins on the right
            while (total > S) {  // shrink: while the window is over budget, the leftmost day leaves
                total -= c[l];
                l++;  // viz: shrink
            }
            // Now total <= S (or the window is empty), so l..r is a valid stretch.
            if (r - l + 1 > best) {
                best = r - l + 1;  // viz: better
            }
        }
        System.out.println(best);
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
