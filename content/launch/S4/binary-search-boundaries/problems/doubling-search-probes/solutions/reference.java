import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] a = new int[n];  // line p of the register is a[p - 1]
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < q; k++) {
            int x = in.nextInt();
            // Part 1, doubling: look at lines 1, 2, 4, 8, ... until a number >= x or the line is past n.
            int looks = 0;
            int p = 1;
            while (p <= n) {
                looks++;  // viz: double
                if (a[p - 1] >= x) break;
                p *= 2;
            }
            // Part 2, the plain search on lines p / 2 + 1 .. min(p, n), exactly as the statement writes it.
            int lo = p / 2 + 1, hi = Math.min(p, n);
            int pos = -1;
            while (lo <= hi) {
                int mid = lo + (hi - lo) / 2;
                looks++;  // viz: inner
                if (a[mid - 1] == x) {
                    pos = mid;
                    break;
                }
                if (a[mid - 1] < x) lo = mid + 1;
                else hi = mid - 1;
            }
            out.append(pos).append(' ').append(looks).append('\n');  // viz: answer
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
