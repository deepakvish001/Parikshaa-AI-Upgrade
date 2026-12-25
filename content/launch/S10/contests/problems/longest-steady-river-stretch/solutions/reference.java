import java.io.*;
import java.util.*;

public class Main {
    // h[0..n-1] are the readings; question k covers days l[k]..r[k], counted from 1. Return q lengths.
    static int[] steadyStretch(int n, int d, int[] h, int q, int[] l, int[] r) {
        int[] far = new int[n], high = new int[n], low = new int[n], answer = new int[q];
        int hh = 0, ht = 0, lh = 0, lt = 0, end = 0;
        for (int i = 0; i < n; i++) {
            while (end < n) {
                int v = h[end];
                int top = hh < ht ? Math.max(h[high[hh]], v) : v;
                int bottom = lh < lt ? Math.min(h[low[lh]], v) : v;
                if (top - bottom > d) break;
                while (hh < ht && h[high[ht - 1]] <= v) ht--;
                high[ht++] = end;
                while (lh < lt && h[low[lt - 1]] >= v) lt--;
                low[lt++] = end;
                end++;
            }
            far[i] = end - 1;  // viz: reach
            if (high[hh] == i) hh++;
            if (low[lh] == i) lh++;
        }
        int[][] table = new int[16][];
        table[0] = new int[n];
        for (int i = 0; i < n; i++) table[0][i] = far[i] - i + 1;
        for (int j = 1, w = 1; 2 * w <= n; j++, w *= 2) {
            table[j] = new int[n - 2 * w + 1];
            for (int i = 0; i + 2 * w <= n; i++) table[j][i] = Math.max(table[j - 1][i], table[j - 1][i + w]);
        }
        for (int k = 0; k < q; k++) {
            int a = l[k] - 1, b = r[k] - 1;
            int lo = a, hi = b;
            while (lo < hi) {
                int mid = (lo + hi) / 2;
                if (far[mid] >= b) hi = mid;
                else lo = mid + 1;
            }
            int best = b - lo + 1;
            if (lo > a) {
                int j = 31 - Integer.numberOfLeadingZeros(lo - a);
                best = Math.max(best, Math.max(table[j][a], table[j][lo - (1 << j)]));
            }
            answer[k] = best;  // viz: ask
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt(), d = in.nextInt();
        int[] h = new int[n], l = new int[q], r = new int[q];
        for (int i = 0; i < n; i++) h[i] = in.nextInt();
        for (int i = 0; i < q; i++) {
            l[i] = in.nextInt();
            r[i] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int v : steadyStretch(n, d, h, q, l, r)) out.append(v).append('\n');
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
