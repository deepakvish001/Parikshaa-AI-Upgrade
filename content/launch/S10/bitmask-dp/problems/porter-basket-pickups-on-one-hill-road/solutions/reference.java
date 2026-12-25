import java.io.*;
import java.util.*;

public class Main {
    // loads[i] = {a, b, w}. Return the smallest time.
    static long fastestTrip(long cap, long start, long up, long down, long[][] loads) {
        int k = loads.length, m = 2 * k + 1;
        long[] place = new long[m];
        place[0] = start;
        for (int i = 0; i < k; i++) {
            place[2 * i + 1] = loads[i][0];
            place[2 * i + 2] = loads[i][1];
        }
        int[] power = new int[k + 1];
        power[0] = 1;
        for (int i = 0; i < k; i++) power[i + 1] = power[i] * 3;
        long[] dp = new long[power[k] * m];
        Arrays.fill(dp, -1);
        dp[0] = 0;
        for (int code = 0; code < power[k]; code++) {
            long weight = 0;
            for (int i = 0; i < k; i++)
                if (code / power[i] % 3 == 1) weight += loads[i][2];  // viz: state
            for (int at = 0; at < m; at++) {
                long time = dp[code * m + at];
                if (time < 0) continue;
                for (int i = 0; i < k; i++) {
                    int d = code / power[i] % 3;
                    if (d == 2 || (d == 0 && weight + loads[i][2] > cap)) continue;
                    int to = 2 * i + 1 + d;
                    long step = place[to] > place[at] ? (place[to] - place[at]) * up : (place[at] - place[to]) * down;
                    int slot = (code + power[i]) * m + to;
                    if (dp[slot] < 0 || time + step < dp[slot]) dp[slot] = time + step;
                }
            }
        }
        long best = -1;
        for (int at = 0; at < m; at++) {
            long time = dp[(power[k] - 1) * m + at];
            if (time >= 0 && (best < 0 || time < best)) best = time;
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int k = in.nextInt();
        long cap = in.nextLong(), start = in.nextLong(), up = in.nextLong(), down = in.nextLong();
        long[][] loads = new long[k][3];
        for (long[] load : loads)
            for (int j = 0; j < 3; j++) load[j] = in.nextLong();
        System.out.println(fastestTrip(cap, start, up, down, loads));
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
