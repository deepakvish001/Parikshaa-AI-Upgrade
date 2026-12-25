import java.io.*;
import java.util.*;

public class Main {
    static int atMost(int[] a, long x) {
        int lo = 0, hi = a.length;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (a[mid] <= x) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }

    static long safeScore(int m, int k, int[] bold, int[] sure) {
        int n = bold.length;
        int[] up = bold.clone(), low = sure.clone();
        Arrays.sort(up);
        Arrays.sort(low);
        long[] pre = new long[n + 1], top = new long[n + 1];
        for (int i = 0; i < n; i++) {
            pre[i + 1] = pre[i] + up[i];
            top[i + 1] = top[i] + low[n - 1 - i];
        }
        long best = 0;
        for (int j = -1; j < n; j++) {
            long t = j < 0 ? 0 : up[j];
            int i = atMost(up, t);
            int c = Math.min(m, n - atMost(low, t));
            long value = pre[i] + t * (n - i) - k * t + top[c] - c * t;  // viz: level
            best = Math.max(best, value);
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), k = in.nextInt();
        int[] bold = new int[n], sure = new int[n];
        for (int i = 0; i < n; i++) {
            bold[i] = in.nextInt();
            sure[i] = in.nextInt();
        }
        System.out.println(safeScore(m, k, bold, sure));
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
