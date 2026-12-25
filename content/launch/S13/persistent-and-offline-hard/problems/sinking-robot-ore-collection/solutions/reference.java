import java.io.*;
import java.util.*;

public class Main {
    static final int W = 100001;
    static final long NONE = -4000000000000000L;
    static int[][] items;
    static long[] gain, best, top;
    static long cost;

    // walks to a larger place; the place is x or, for walks to the left, W - x
    static void sweep(int[] line, int mid, boolean flip) {
        for (int i : line) {
            int place = flip ? W - items[i][1] : items[i][1];
            if (i < mid) {
                long value = best[i] + cost * place;
                for (int k = place; k <= W; k += k & -k) top[k] = Math.max(top[k], value);
            } else {
                long value = NONE;
                for (int k = place; k > 0; k -= k & -k) value = Math.max(value, top[k]);
                gain[i] = Math.max(gain[i], value - cost * place);
            }
        }
        for (int i : line) {
            if (i >= mid) continue;
            for (int k = flip ? W - items[i][1] : items[i][1]; k <= W; k += k & -k) top[k] = NONE;
        }
    }

    static int[] pick(int[] line, int mid, boolean first, int size) {
        int[] out = new int[size];
        int at = 0;
        for (int i : line) if ((i < mid) == first) out[at++] = i;
        return out;
    }

    // ahead: the items lo..hi-1 by t - x, behind: by t + x
    static void solve(int lo, int hi, int[] ahead, int[] behind) {
        if (hi - lo == 1) {
            best[lo] = gain[lo] + items[lo][3];  // viz: take
            return;
        }
        int mid = (lo + hi) / 2;
        solve(lo, mid, pick(ahead, mid, true, mid - lo), pick(behind, mid, true, mid - lo));
        sweep(ahead, mid, false);
        sweep(behind, mid, true);
        solve(mid, hi, pick(ahead, mid, false, hi - mid), pick(behind, mid, false, hi - mid));
    }

    // the items by t + sign * x, equal ones by their number
    static int[] sorted(int n, int sign) {
        long[] keys = new long[n];
        for (int i = 0; i < n; i++) keys[i] = (items[i][0] + (long) sign * items[i][1] + W) * n + i;
        Arrays.sort(keys);
        int[] out = new int[n];
        for (int i = 0; i < n; i++) out[i] = (int) (keys[i] % n);
        return out;
    }

    // samples[i] = {t, x, d, v}. Return the largest earning.
    static long bestEarning(int c, int[][] samples) {
        items = samples.clone();
        cost = c;
        Arrays.sort(items, (a, b) -> a[2] != b[2] ? Integer.compare(a[2], b[2]) : Integer.compare(a[0], b[0]));
        int n = items.length;
        gain = new long[n];
        best = new long[n];
        top = new long[W + 1];
        Arrays.fill(top, NONE);
        solve(0, n, sorted(n, -1), sorted(n, 1));
        long answer = 0;
        for (long b : best) answer = Math.max(answer, b);
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), c = in.nextInt();
        int[][] samples = new int[n][4];
        for (int[] s : samples) for (int k = 0; k < 4; k++) s[k] = in.nextInt();
        System.out.println(bestEarning(c, samples));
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
