import java.io.*;
import java.util.*;

public class Main {
    static int[] prv, nxt;
    static int left = 1, right = 0;
    static long cost = 0;
    static long[] old, now;
    static void move(int l, int r) {
        while (left > l) { left--; if (nxt[left] <= right) cost += nxt[left] - left; }
        while (right < r) { right++; if (prv[right] >= left) cost += right - prv[right]; }
        while (left < l) { if (nxt[left] <= right) cost -= nxt[left] - left; left++; }
        while (right > r) { if (prv[right] >= left) cost -= right - prv[right]; right--; }
    }
    static void fill(int lo, int hi, int first, int last) {
        if (lo > hi) return;
        int mid = (lo + hi) / 2, at = first;
        long best = 1000000000000000000L;
        for (int j = first; j <= Math.min(last, mid - 1); j++) {
            move(j + 1, mid);
            if (old[j] + cost < best) {
                best = old[j] + cost;
                at = j;
            }
        }
        now[mid] = best;  // viz: cell
        fill(lo, mid - 1, first, at);
        fill(mid + 1, hi, at, last);
    }
    static long minRent(int n, int k, int[] col) {
        prv = new int[n + 2];
        nxt = new int[n + 2];
        Arrays.fill(nxt, n + 1);
        int[] seen = new int[n + 1];
        old = new long[n + 1];
        for (int i = 1; i <= n; i++) {
            int p = seen[col[i - 1]];
            prv[i] = p;
            if (p > 0) nxt[p] = i;
            seen[col[i - 1]] = i;
            old[i] = old[i - 1] + (p > 0 ? i - p : 0);
        }
        for (int day = 2; day <= k; day++) {
            now = new long[n + 1];
            fill(day, n, day - 1, n - 1);
            old = now;
        }
        return old[n];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] col = new int[n];
        for (int i = 0; i < n; i++) col[i] = in.nextInt();
        System.out.println(minRent(n, k, col));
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
