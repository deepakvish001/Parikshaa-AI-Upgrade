import java.io.*;
import java.util.*;

public class Main {
    // Return the m-th smallest key with at most k falls, or -1.
    static int mthKey(int[] a, int k, int m) {
        int n = a.length;
        int[][] cost = new int[30][2];
        for (int i = 0; i + 1 < n; i++) {
            if (a[i] == a[i + 1]) continue;
            int h = 31 - Integer.numberOfLeadingZeros(a[i] ^ a[i + 1]);
            cost[h][a[i] > a[i + 1] ? 0 : 1]++;  // viz: pair
        }
        k = Math.min(k, n - 1);
        long[][] ways = new long[31][k + 1];
        Arrays.fill(ways[0], 1);
        for (int h = 0; h < 30; h++)
            for (int s = 0; s <= k; s++) {
                long value = 0;
                if (s >= cost[h][0]) value += ways[h][s - cost[h][0]];
                if (s >= cost[h][1]) value += ways[h][s - cost[h][1]];
                ways[h + 1][s] = value;
            }
        if (ways[30][k] < m) return -1;
        long left = m;
        int x = 0;
        for (int h = 29; h >= 0; h--) {
            long zero = k >= cost[h][0] ? ways[h][k - cost[h][0]] : 0;
            if (left > zero) {
                left -= zero;
                k -= cost[h][1];
                x |= 1 << h;  // viz: one
            } else {
                k -= cost[h][0];
            }
        }
        return x;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        int m = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(mthKey(a, k, m));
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
