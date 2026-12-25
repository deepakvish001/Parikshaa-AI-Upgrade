import java.io.*;
import java.util.*;

public class Main {
    static long[] setsOf(int x, int y, int[][] rides, long[] fare) {
        int n = rides.length, full = (1 << n) - 1, far = 1000000000;
        long[] value = new long[full + 1];
        int[] fin = new int[(full + 1) * n];
        java.util.Arrays.fill(fin, far);
        for (int i = 0; i < n; i++) {
            int arrive = Math.abs(x - rides[i][0]) + Math.abs(y - rides[i][1]);
            if (arrive <= rides[i][5]) fin[(1 << i) * n + i] = Math.max(arrive, rides[i][4]) + length(rides[i]);
        }
        for (int mask = 1; mask <= full; mask++)
            for (int i = 0; i < n; i++) {
                int time = fin[mask * n + i];
                if (time == far) continue;
                value[mask] = fare[mask];
                for (int j = 0; j < n; j++) {
                    if ((mask >> j & 1) != 0) continue;
                    int arrive = time + Math.abs(rides[i][2] - rides[j][0]) + Math.abs(rides[i][3] - rides[j][1]);
                    if (arrive > rides[j][5]) continue;
                    int to = (mask | 1 << j) * n + j;
                    fin[to] = Math.min(fin[to], Math.max(arrive, rides[j][4]) + length(rides[j]));
                }
            }
        return value;
    }

    static int length(int[] r) {
        return Math.abs(r[0] - r[2]) + Math.abs(r[1] - r[3]);
    }

    // cabs = {x1, y1, x2, y2}; rides[i] = {px, py, dx, dy, E, L, f}.
    static long twoCabFare(int[] cabs, int[][] rides) {
        int n = rides.length, full = (1 << n) - 1;
        long[] fare = new long[full + 1];
        for (int mask = 1; mask <= full; mask++) fare[mask] = fare[mask & (mask - 1)] + rides[Integer.numberOfTrailingZeros(mask)][6];
        long[] one = setsOf(cabs[0], cabs[1], rides, fare);
        long[] two = setsOf(cabs[2], cabs[3], rides, fare);
        for (int bit = 0; bit < n; bit++)
            for (int mask = 0; mask <= full; mask++)
                if ((mask >> bit & 1) != 0) two[mask] = Math.max(two[mask], two[mask ^ (1 << bit)]);
        long best = 0;
        for (int mask = 0; mask <= full; mask++) {
            long total = one[mask] + two[full ^ mask];  // viz: pair
            best = Math.max(best, total);
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] cabs = new int[4];
        for (int i = 0; i < 4; i++) cabs[i] = in.nextInt();
        int[][] rides = new int[n][7];
        for (int i = 0; i < n; i++)
            for (int j = 0; j < 7; j++) rides[i][j] = in.nextInt();
        System.out.println(twoCabFare(cabs, rides));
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
