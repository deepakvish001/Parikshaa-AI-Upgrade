import java.io.*;
import java.util.*;

public class Main {
    static final int HALF = 1 << 17;
    static long[] top = new long[2 * HALF], extra = new long[2 * HALF];

    static void addRange(int v, int lo, int hi, int l, int r, long value) {
        if (r <= lo || hi <= l) return;
        if (l <= lo && hi <= r) {
            top[v] += value;
            extra[v] += value;
            return;
        }
        int mid = (lo + hi) / 2;
        addRange(2 * v, lo, mid, l, r, value);
        addRange(2 * v + 1, mid, hi, l, r, value);
        top[v] = Math.max(top[2 * v], top[2 * v + 1]) + extra[v];
    }

    static long highest(int v, int lo, int hi, int l, int r) {
        if (r <= lo || hi <= l) return Long.MIN_VALUE / 4;
        if (l <= lo && hi <= r) return top[v];
        int mid = (lo + hi) / 2;
        return Math.max(highest(2 * v, lo, mid, l, r), highest(2 * v + 1, mid, hi, l, r)) + extra[v];
    }

    static void place(int at, long value) {
        int x = HALF + at;
        top[x] = value;
        for (x >>= 1; x > 0; x >>= 1) top[x] = Math.max(top[2 * x], top[2 * x + 1]) + extra[x];
    }

    // need[s] and worth[s] for kinds s from 1; seen[0..n-1]. Return {score, days}.
    static long[] bestDays(int n, int L, long C, int[] need, long[] worth, int[] seen) {
        final long scale = 1 << 18;
        Arrays.fill(top, Long.MIN_VALUE / 4);
        int m = need.length;
        int[] total = new int[m], filled = new int[m];
        for (int s : seen) total[s]++;
        int[][] places = new int[m][];
        for (int s = 0; s < m; s++) {
            places[s] = new int[total[s] + 1];
            filled[s] = 1;
        }
        long best = 0;
        for (int i = 1; i <= n; i++) {
            int s = seen[i - 1];
            place(i - 1, best - C * scale - 1);
            int[] at = places[s];
            at[filled[s]++] = i;
            int have = filled[s] - 2, k = need[s];
            if (k <= have + 1) addRange(1, 0, HALF, at[have + 1 - k], at[have + 2 - k], worth[s] * scale);  // viz: gain
            if (k <= have) addRange(1, 0, HALF, at[have - k], at[have + 1 - k], -worth[s] * scale);  // viz: lose
            best = highest(1, 0, HALF, Math.max(0, i - L), i);  // viz: day
        }
        long score = (best + scale - 1) >> 18;
        return new long[] {score, score * scale - best};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), L = in.nextInt();
        long C = in.nextLong();
        int[] need = new int[m + 1], seen = new int[n];
        long[] worth = new long[m + 1];
        for (int s = 1; s <= m; s++) need[s] = in.nextInt();
        for (int s = 1; s <= m; s++) worth[s] = in.nextLong();
        for (int i = 0; i < n; i++) seen[i] = in.nextInt();
        long[] answer = bestDays(n, L, C, need, worth, seen);
        System.out.println(answer[0] + " " + answer[1]);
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
