import java.io.*;
import java.util.*;

public class Main {
    // pair i joins accounts u[i] and v[i]. Return the number of ways to direct all pairs.
    static long countWays(int n, int s, int t, int[] u, int[] v) {
        int[] near = new int[n];
        for (int i = 0; i < u.length; i++) {
            near[u[i] - 1] |= 1 << (v[i] - 1);
            near[v[i] - 1] |= 1 << (u[i] - 1);
        }
        int size = 1 << n;
        int[] reach = new int[size], sign = new int[size];
        sign[0] = -1;
        for (int mask = 1; mask < size; mask++) {
            int x = Integer.numberOfTrailingZeros(mask), rest = mask & (mask - 1);
            reach[mask] = reach[rest] | near[x];
            if (sign[rest] != 0 && (near[x] & rest) == 0) sign[mask] = -sign[rest];
        }
        int start = 1 << (s - 1), end = 1 << (t - 1), full = size - 1;
        long[] ways = new long[size];
        ways[start] = 1;
        for (int group = 1; group < size; group++) {
            if ((group & start) == 0 || group == start) continue;
            int free = group ^ start;
            long total = 0;
            for (int sinks = free; sinks != 0; sinks = (sinks - 1) & free)
                if (sign[sinks] != 0 && (sinks & ~reach[group ^ sinks]) == 0) total += sign[sinks] * ways[group ^ sinks];
            ways[group] = total;  // viz: group
        }
        long answer = 0;
        int others = full ^ start ^ end;
        for (int extra = others;; extra = (extra - 1) & others) {
            int sinks = extra | end, rest = full ^ sinks;
            if (sign[sinks] != 0 && (sinks & ~reach[rest]) == 0) answer += sign[sinks] * ways[rest];
            if (extra == 0) break;
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), s = in.nextInt(), t = in.nextInt();
        int[] u = new int[m], v = new int[m];
        for (int i = 0; i < m; i++) {
            u[i] = in.nextInt();
            v[i] = in.nextInt();
        }
        System.out.println(countWays(n, s, t, u, v));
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
