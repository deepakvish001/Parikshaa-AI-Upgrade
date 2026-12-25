import java.io.*;
import java.util.*;

public class Main {
    // s and t have the letters 0 and 1. Return the fewest slides, or -1.
    static long fewestSlides(String s, String t) {
        if (s.equals(t)) return 0;
        int n = s.length(), m = 0, other = 0;
        int[] p = new int[n], q = new int[n];
        for (int i = 0; i < n; i++) {
            if (s.charAt(i) == '1') p[m++] = i;
            if (t.charAt(i) == '1') q[other++] = i;
        }
        if (m != other) return -1;
        boolean free = false;
        for (int k = 0; k < m; k++) {
            int gap = k + 1 < m ? p[k + 1] - p[k] : p[0] + n - p[k];
            if (gap >= 3) free = true;
        }
        if (!free) return -1;
        // piece k goes to goal k + r, where goal j + m is goal j one round later
        int[] fail = new int[m];
        for (int i = 1, k = 0; i < m; i++) {
            while (k > 0 && (p[i] - p[k]) % 2 != 0) k = fail[k - 1];
            if ((p[i] - p[k]) % 2 == 0) k++;
            fail[i] = k;
        }
        boolean[] fits = new boolean[2 * m];
        boolean any = false;
        for (int i = 0, k = 0; i < 3 * m - 1; i++) {
            int v = (q[i % m] + i / m * (n % 2)) % 2;
            while (k > 0 && (k == m || v != p[k] % 2)) k = fail[k - 1];
            if (v == p[k] % 2) k++;
            if (k == m) {
                fits[i - m + 1] = true;
                any = true;
                if (m == 1) k = 0;
            }
        }
        if (!any) return -1;
        int[] border = new int[n];
        int diff = 0;
        for (int i = 0; i < n; i++) {
            diff += s.charAt(i) - t.charAt(i);
            border[i] = diff;  // viz: border
        }
        Arrays.sort(border);
        int middle = -border[n / 2];
        long best = -1;
        for (int step = 1; step >= -1; step -= 2) {
            int r = middle;
            while (!fits[Math.floorMod(r, 2 * m)]) r += step;
            long cost = 0;
            for (int k = 0; k < m; k++) {
                long goal = q[Math.floorMod(k + r, m)] + (long) Math.floorDiv(k + r, m) * n;
                cost += Math.abs(p[k] - goal);
            }
            cost /= 2;
            if (best < 0 || cost < best) best = cost;
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int boards = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (boards-- > 0) {
            String s = in.next();
            String t = in.next();
            out.append(fewestSlides(s, t)).append('\n');
        }
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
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
