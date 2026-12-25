import java.io.*;
import java.util.*;

public class Main {
    // Return the smallest hour by which all parcels can be delivered, or -1.
    static long earliestHour(int m, long[] s, long[] a, int[] p) {
        long[] need = new long[1 << m], trips = new long[1 << m];
        for (int mask : p) {
            if (mask == 0) return -1;
            need[mask]++;
        }
        for (int j = 0; j < m; j++)
            for (int group = 0; group < (1 << m); group++)
                if ((group >> j & 1) == 1) need[group] += need[group ^ (1 << j)];
        long latest = 0, slowest = 0;
        for (int j = 0; j < m; j++) {
            latest = Math.max(latest, a[j]);
            slowest = Math.max(slowest, s[j]);
        }
        long low = 0, high = latest + p.length * slowest;
        while (low < high) {
            long mid = (low + high) / 2;
            for (int j = 0; j < m; j++) {
                long own = mid > a[j] ? (mid - a[j]) / s[j] : 0;
                for (int group = 0; group < (1 << j); group++) trips[group | (1 << j)] = trips[group] + own;
            }
            boolean fits = true;
            for (int group = 0; group < (1 << m) && fits; group++) fits = trips[group] >= need[group];
            if (fits) high = mid;  // viz: check
            else low = mid + 1;
        }
        return low;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        long[] s = new long[m], a = new long[m];
        for (int j = 0; j < m; j++) {
            s[j] = in.nextLong();
            a[j] = in.nextLong();
        }
        int[] p = new int[n];
        for (int i = 0; i < n; i++) p[i] = in.nextInt();
        System.out.println(earliestHour(m, s, a, p));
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
