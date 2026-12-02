import java.io.*;
import java.util.*;

// Bug: keeps only the OR of the window, with no counts per bit, and "removes" day l with
// cur & ~a[l]. That also clears bits that other days in the window still have: with 4 4 8 and
// k = 12 it thinks dropping the first 4 leaves 8, so it never finds the stretch 4 8.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt(), k = in.nextInt();
            int[] a = new int[n];
            for (int i = 0; i < n; i++) a[i] = in.nextInt();
            int cur = 0, l = 0, best = -1;
            for (int r = 0; r < n; r++) {
                cur |= a[r];
                while (l < r && (cur & ~a[l]) >= k) {
                    cur &= ~a[l];
                    l++;
                }
                if (cur >= k && (best == -1 || r - l + 1 < best)) best = r - l + 1;
            }
            out.append(best).append('\n');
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
