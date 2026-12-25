import java.io.*;
import java.util.*;

public class Main {
    // desks[i] = {t, d}. Return the smallest number of minutes for m parcels.
    static long fastestPacking(int p, int m, int[][] desks) {
        long low = 1, high = Long.MAX_VALUE;
        for (int[] desk : desks) high = Math.min(high, (long) desk[0] * m + (long) desk[1] * m * (m - 1) / 2);
        int[] counts = new int[desks.length];
        while (low < high) {
            long mid = (low + high) / 2;
            for (int i = 0; i < desks.length; i++) {
                long t = desks[i][0], d = desks[i][1];
                int a = 0, b = m;
                while (a < b) {
                    long x = (a + b + 1) / 2;
                    if (x * t + d * x * (x - 1) / 2 <= mid) a = (int) x;
                    else b = (int) x - 1;
                }
                counts[i] = a;
            }
            Arrays.sort(counts);
            long total = 0;
            for (int i = 0; i < p; i++) total += counts[desks.length - 1 - i];
            if (total >= m) high = mid;  // viz: try
            else low = mid + 1;  // viz: more
        }
        return low;
    }
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int p = in.nextInt();
        int m = in.nextInt();
        int[][] desks = new int[n][2];
        for (int i = 0; i < n; i++) {
            desks[i][0] = in.nextInt();
            desks[i][1] = in.nextInt();
        }
        System.out.println(fastestPacking(p, m, desks));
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
