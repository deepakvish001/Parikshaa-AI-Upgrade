import java.io.*;
import java.util.*;

public class Main {
    // log is a string, gaps is a list of g. Return one count for each g.
    static long[] countHabits(String log, int[] gaps) {
        int n = log.length();
        int[] order = new int[n], rnk = new int[n];
        for (int i = 0; i < n; i++) rnk[i] = log.charAt(i);
        long[] keys = new long[n], packed = new long[n];
        for (int width = 1;; width *= 2) {
            for (int i = 0; i < n; i++) {
                keys[i] = rnk[i] * 100000L + (i + width < n ? rnk[i + width] + 1 : 0);
                packed[i] = keys[i] * 65536 + i;
            }
            java.util.Arrays.sort(packed);
            int groups = 0;
            for (int p = 0; p < n; p++) {
                order[p] = (int) (packed[p] & 65535);
                if (p > 0 && keys[order[p]] != keys[order[p - 1]]) groups++;
                rnk[order[p]] = groups;
            }
            if (groups == n - 1) break;
        }
        int[] common = new int[n + 1];
        for (int i = 0, same = 0; i < n; i++) {
            if (rnk[i] == 0) {
                same = 0;
                continue;
            }
            int j = order[rnk[i] - 1];
            while (i + same < n && j + same < n && log.charAt(i + same) == log.charAt(j + same)) same++;
            common[rnk[i]] = same;
            if (same > 0) same--;
        }
        long[] ramp = new long[n + 1], total = new long[n + 1];
        int[] depths = new int[n + 2], lows = new int[n + 2], highs = new int[n + 2];
        int size = 1;
        lows[0] = n;
        highs[0] = -1;
        for (int p = 1; p <= n; p++) {
            int here = common[p], low = order[p - 1], high = order[p - 1];
            while (depths[size - 1] > here) {
                size--;
                int depth = depths[size];
                low = Math.min(low, lows[size]);
                high = Math.max(high, highs[size]);
                int above = Math.max(here, depths[size - 1]), spread = high - low;
                if (spread > above) {
                    ramp[spread - above]++;  // viz: group
                    if (spread > depth) ramp[spread - depth]--;
                }
            }
            if (depths[size - 1] == here) {
                lows[size - 1] = Math.min(lows[size - 1], low);
                highs[size - 1] = Math.max(highs[size - 1], high);
            } else {
                depths[size] = here;
                lows[size] = low;
                highs[size] = high;
                size++;
            }
        }
        long bigger = 0;
        for (int g = n - 1; g >= 0; g--) {
            bigger += ramp[g + 1];
            total[g] = total[g + 1] + bigger;
        }
        long[] answers = new long[gaps.length];
        for (int j = 0; j < gaps.length; j++) answers[j] = total[gaps[j]];  // viz: ask
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        String log = in.next();
        int[] gaps = new int[q];
        for (int j = 0; j < q; j++) gaps[j] = in.nextInt();
        StringBuilder sb = new StringBuilder();
        for (long x : countHabits(log, gaps)) sb.append(x).append('\n');
        System.out.print(sb);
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
