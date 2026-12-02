import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt(), k = in.nextInt();
            // zig-zag over the tiles 1..k+1: 1, k+1, 2, k, ... gives the hops k, k-1, ..., 1
            int[] p = new int[n];
            int len = 0;
            int lo = 1, hi = k + 1;
            while (lo <= hi) {
                p[len++] = lo;   // viz: low
                lo++;
                if (lo <= hi) {
                    p[len++] = hi;   // viz: high
                    hi--;
                }
            }
            // the tiles k+2..n in order: every new hop is 1, which is already used
            for (int v = k + 2; v <= n; v++) {
                p[len++] = v;   // viz: rest
            }
            for (int i = 0; i < n; i++) {
                out.append(p[i]).append(i + 1 < n ? ' ' : '\n');
            }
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
