import java.io.*;
import java.util.*;

public class Main {
    static long bestPay(int g, int k, int[] l, int[] r, int[] p) {
        int n = l.length;
        int[][] ads = new int[n][];
        for (int i = 0; i < n; i++) ads[i] = new int[] {r[i], l[i], p[i]};
        Arrays.sort(ads, (a, b) -> Integer.compare(a[0], b[0]));
        int[] before = new int[n];
        for (int i = 0; i < n; i++) {
            int lo = 0, hi = n;
            while (lo < hi) {
                int mid = (lo + hi) / 2;
                if (ads[mid][0] <= ads[i][1] - g) lo = mid + 1;
                else hi = mid;
            }
            before[i] = lo;
        }
        long[] row = new long[n + 1];
        for (int used = 0; used < Math.min(k, n); used++) {
            long[] now = new long[n + 1];
            for (int i = 0; i < n; i++) {
                long take = (int) row[before[i]] + ads[i][2];
                now[i + 1] = Math.max(now[i], take);  // viz: ad
            }
            row = now;
        }
        return row[n];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt(), g = in.nextInt();
        int[] l = new int[n], r = new int[n], p = new int[n];
        for (int i = 0; i < n; i++) {
            l[i] = in.nextInt();
            r[i] = in.nextInt();
            p[i] = in.nextInt();
        }
        System.out.println(bestPay(g, k, l, r, p));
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
