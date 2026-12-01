import java.io.*;
import java.util.*;

public class Main {
    // Wrong: picks the best guard with >=, so on a tie it keeps the LARGEST guard number
    // instead of the smallest.
    // Sweep over arrivals (+g) and departures (-g). count = guards on duty, idsum = sum of
    // their numbers; when count == 1, idsum is the lone guard. idsum can pass 2^31: long.
    // Returns {total solo time, best guard (or -1), its solo time, longest unbroken solo stretch}.
    static long[] soloDuty(int[] gs, int[] ls, int[] rs) {
        int n = gs.length;
        // one event = time * 2^20 + (g + 2^19): sorting longs sorts by time, then by g
        long[] ev = new long[2 * n];
        for (int k = 0; k < n; k++) {
            ev[2 * k] = ((long) ls[k] << 20) + (gs[k] + (1 << 19));
            ev[2 * k + 1] = ((long) rs[k] << 20) + (-gs[k] + (1 << 19));
        }
        Arrays.sort(ev);
        long[] solo = new long[100001];
        long total = 0, longest = 0, runLen = 0, idsum = 0;
        int runG = -1, count = 0;
        int i = 0, m = ev.length;
        while (i < m) {
            long t = ev[i] >> 20;
            while (i < m && (ev[i] >> 20) == t) {
                int g = (int) (ev[i] & ((1 << 20) - 1)) - (1 << 19);
                count += g > 0 ? 1 : -1;
                idsum += g;
                i++;
            }
            if (i == m) break;
            long length = (ev[i] >> 20) - t;  // the piece [t, next event time)
            if (count == 1) {
                int who = (int) idsum;
                total += length;
                solo[who] += length;
                if (runG == who) runLen += length;
                else { runG = who; runLen = length; }
                longest = Math.max(longest, runLen);
            } else {
                runG = -1; runLen = 0;
            }
        }
        long bestG = -1, best = 0;
        for (int g = 1; g <= 100000; g++)
            if (solo[g] >= best && solo[g] > 0) { best = solo[g]; bestG = g; }
        return new long[] {total, bestG, best, longest};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] gs = new int[n], ls = new int[n], rs = new int[n];
        for (int k = 0; k < n; k++) {
            gs[k] = in.nextInt();
            ls[k] = in.nextInt();
            rs[k] = in.nextInt();
        }
        long[] res = soloDuty(gs, ls, rs);
        System.out.println(res[0] + " " + res[1] + " " + res[2] + " " + res[3]);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
