import java.io.*;
import java.util.*;

public class Main {
    // Return {p, q}: the best total a / total b in lowest terms.
    static long[] bestStretch(int L, int[] a, int[] b) {
        int n = a.length;
        long p = 0, q = 1;
        long[] c = new long[n], sa = new long[n + 1], sb = new long[n + 1], pre = new long[n + 1];
        int[] window = new int[n];
        while (true) {
            for (int i = 0; i < n; i++) {
                c[i] = a[i] * q - b[i] * p;
                sa[i + 1] = sa[i] + a[i];
                sb[i + 1] = sb[i] + b[i];
                pre[i + 1] = pre[i] + c[i];
            }
            long[] best = {Long.MIN_VALUE, 0, 1}, skipped = null;
            int low = 0, head = 0, tail = 0;
            for (int r = 0; r < n; r++) {
                while (tail > head && c[window[tail - 1]] >= c[r]) tail--;
                window[tail++] = r;
                if (window[head] <= r - L) head++;
                if (r < L - 1) continue;
                if (skipped != null) skipped = new long[] {skipped[0] + c[r], skipped[1] + a[r], skipped[2] + b[r]};
                int start = r - L + 1, k = window[head];
                long[] exact = {pre[r + 1] - pre[start] - c[k], sa[r + 1] - sa[start] - a[k], sb[r + 1] - sb[start] - b[k]};
                if (skipped == null || exact[0] > skipped[0]) skipped = exact;
                if (pre[start] < pre[low]) low = start;
                long[] whole = {pre[r + 1] - pre[low], sa[r + 1] - sa[low], sb[r + 1] - sb[low]};
                long[] last = {pre[r] - pre[low], sa[r] - sa[low], sb[r] - sb[low]};
                if (r - low >= L - 1 && last[0] > skipped[0]) skipped = last;
                long[] top = whole[0] >= skipped[0] ? whole : skipped;
                if (top[0] > best[0]) best = top;
            }
            if (best[0] <= 0) return new long[] {p, q};  // viz: round
            long x = best[1], y = best[2];
            while (y != 0) {
                long t = x % y;
                x = y;
                y = t;
            }
            p = best[1] / x;
            q = best[2] / x;
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), L = in.nextInt();
        int[] a = new int[n], b = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        for (int i = 0; i < n; i++) b[i] = in.nextInt();
        long[] r = bestStretch(L, a, b);
        System.out.println(r[0] + " " + r[1]);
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
