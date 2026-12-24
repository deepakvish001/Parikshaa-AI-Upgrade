import java.io.*;
import java.util.*;

public class Main {
    // a[0..n-1] are the tokens in arrival order. Return the total steps.
    static long totalWalk(int n, int[] a) {
        long[] keys = new long[n];
        for (int i = 0; i < n; i++) keys[i] = (long) a[i] * 100000L + i;
        java.util.Arrays.sort(keys);
        int[] rank = new int[n];
        for (int r = 0; r < n; r++) rank[(int) (keys[r] % 100000L)] = r;
        int[] before = new int[n], after = new int[n], low = new int[n], high = new int[n];
        for (int r = 0; r < n; r++) { before[r] = r - 1; after[r] = r + 1; }
        for (int i = n - 1; i >= 0; i--) {
            int r = rank[i];
            low[i] = before[r];
            high[i] = after[r];
            if (low[i] >= 0) after[low[i]] = high[i];
            if (high[i] < n) before[high[i]] = low[i];
        }
        int size = 1;
        while (size < n) size *= 2;
        int far = n + 1;
        int[] seg = new int[2 * size];
        int[] depth = new int[n];
        java.util.Arrays.fill(seg, far);
        long total = 0;
        for (int i = 0; i < n; i++) {
            int r = rank[i];
            int above = Math.max(low[i] >= 0 ? depth[low[i]] : 0, high[i] < n ? depth[high[i]] : 0);
            depth[r] = above + 1;
            for (int node = size + r; node > 0 && seg[node] > depth[r]; node /= 2) seg[node] = depth[r];
            if (i == 0) continue;
            int last = rank[i - 1];
            int top = far;
            for (int left = size + Math.min(r, last), right = size + Math.max(r, last) + 1; left < right; left /= 2, right /= 2) {
                if ((left & 1) == 1) top = Math.min(top, seg[left++]);
                if ((right & 1) == 1) top = Math.min(top, seg[--right]);
            }
            total += depth[r] + depth[last] - 2 * top;  // viz: walk
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(totalWalk(n, a));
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
