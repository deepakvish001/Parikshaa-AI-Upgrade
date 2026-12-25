import java.io.*;
import java.util.*;

public class Main {
    // The car at station i (0-indexed) stops every s[i] stations, at most m[i] times. Return the trips to n - 1.
    static int countTrips(int n, int[] s, int[] m) {
        int mod = 1000000007;
        int limit = 80;
        int[][] diff = new int[limit + 1][n];
        int[] direct = new int[n];
        int[] ways = new int[n];
        for (int i = 0; i < n; i++) {
            long total = direct[i] + (i == 0 ? 1 : 0);
            for (int step = 1; step <= limit; step++) {
                if (step <= i) diff[step][i] = (diff[step][i] + diff[step][i - step]) % mod;
                total += diff[step][i];
            }
            ways[i] = (int) (total % mod);  // viz: here
            if (i == n - 1) break;
            int step = s[i];
            int last = Math.min(m[i], (n - 1 - i) / step);
            if (last == 0) continue;
            if (step <= limit) {
                diff[step][i + step] = (diff[step][i + step] + ways[i]) % mod;
                long end = i + (long) (last + 1) * step;
                if (end < n) diff[step][(int) end] = (diff[step][(int) end] - ways[i] + mod) % mod;
            } else {
                for (int t = 1; t <= last; t++) {
                    int at = i + t * step;
                    direct[at] = (direct[at] + ways[i]) % mod;
                }
            }
        }
        return ways[n - 1];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] s = new int[n - 1];
        int[] m = new int[n - 1];
        for (int i = 0; i < n - 1; i++) {
            s[i] = in.nextInt();
            m[i] = in.nextInt();
        }
        System.out.println(countTrips(n, s, m));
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
