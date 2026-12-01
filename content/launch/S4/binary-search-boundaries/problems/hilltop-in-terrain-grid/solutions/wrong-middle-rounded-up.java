import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), q = in.nextInt();
        int[] H = new int[n * m];   // H[r * m + c]: height of row r, column c (0-based)
        for (int i = 0; i < n * m; i++) H[i] = in.nextInt();
        // top[c]: the row of the highest cell of column c. Every strip uses all rows, so this never changes.
        int[] top = new int[m];
        for (int c = 0; c < m; c++) {
            int best = 0;
            for (int r = 1; r < n; r++)
                if (H[r * m + c] > H[best * m + c]) best = r;
            top[c] = best;
        }
        StringBuilder sb = new StringBuilder();
        for (int t = 0; t < q; t++) {
            int c1 = in.nextInt() - 1, c2 = in.nextInt() - 1;
            int lo = c1, hi = c2;
            int ar = -1, ac = -1;
            while (lo <= hi) {
                int mid = lo + (hi - lo + 1) / 2;   // BUG: rounds the middle up, the rule rounds it down
                int r = top[mid];
                int here = H[r * m + mid];
                if (mid > c1 && H[r * m + mid - 1] > here) {
                    hi = mid - 1;
                } else if (mid < c2 && H[r * m + mid + 1] > here) {
                    lo = mid + 1;
                } else {
                    ar = r;
                    ac = mid;
                    break;
                }
            }
            sb.append(ar + 1).append(' ').append(ac + 1).append('\n');
        }
        System.out.print(sb);
    }
}

// Reads tokens fast. You only call in.next() / in.nextInt().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }
}
