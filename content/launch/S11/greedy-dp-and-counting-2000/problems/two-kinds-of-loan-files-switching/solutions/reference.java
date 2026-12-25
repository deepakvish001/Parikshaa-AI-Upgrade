import java.io.*;
import java.util.*;

public class Main {
    // home and vehicle hold rows {p, d}. Return the earliest minute, or -1.
    static long earliestClose(long s, long[][] home, long[][] vehicle) {
        Arrays.sort(home, (a, b) -> Long.compare(a[1], b[1]));
        Arrays.sort(vehicle, (a, b) -> Long.compare(a[1], b[1]));
        int n = home.length, m = vehicle.length;
        final long INF = 1L << 60;
        long[] rowH = new long[m + 1], rowV = new long[m + 1];
        long[] newH = new long[m + 1], newV = new long[m + 1];
        Arrays.fill(rowH, INF);
        Arrays.fill(rowV, INF);
        long best = INF;
        for (int i = 0; i <= n; i++) {
            Arrays.fill(newH, INF);
            Arrays.fill(newV, INF);
            if (i > 0) {
                for (int j = 0; j <= m; j++) {
                    long t = Math.min(rowH[j], rowV[j] + s) + home[i - 1][0];
                    if (i == 1 && j == 0) t = home[0][0];
                    if (t <= home[i - 1][1]) newH[j] = t;
                }
            }
            for (int j = 1; j <= m; j++) {
                long t = Math.min(newV[j - 1], newH[j - 1] + s) + vehicle[j - 1][0];
                if (i == 0 && j == 1) t = vehicle[0][0];
                if (t <= vehicle[j - 1][1]) newV[j] = t;
            }
            long[] swap = rowH;
            rowH = newH;
            newH = swap;
            swap = rowV;
            rowV = newV;
            newV = swap;
            best = Math.min(rowH[m], rowV[m]);  // viz: row
        }
        return best < INF ? best : -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        long s = in.nextLong();
        long[][] home = new long[n][2], vehicle = new long[m][2];
        for (long[] f : home) {
            f[0] = in.nextLong();
            f[1] = in.nextLong();
        }
        for (long[] f : vehicle) {
            f[0] = in.nextLong();
            f[1] = in.nextLong();
        }
        System.out.println(earliestClose(s, home, vehicle));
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
