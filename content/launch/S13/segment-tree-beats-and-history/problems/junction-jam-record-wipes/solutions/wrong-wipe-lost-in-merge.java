import java.io.*;
import java.util.*;

public class Main {
    static long[] cur, best, total, high;
    static boolean[] wiped;

    static void apply(int x, long add, long top, boolean wipe) {
        if (wipe) {
            best[x] = cur[x] + top;
            high[x] = total[x] + top;
            wiped[x] = true;
        } else {
            best[x] = Math.max(best[x], cur[x] + top);
            high[x] = Math.max(high[x], total[x] + top);
            wiped[x] = false;
        }
        cur[x] += add;
        total[x] += add;
    }

    static void push(int x) {
        apply(2 * x, total[x], high[x], wiped[x]);
        apply(2 * x + 1, total[x], high[x], wiped[x]);
        total[x] = high[x] = 0;
        wiped[x] = false;
    }

    static void update(int x, int lo, int hi, int l, int r, long add, boolean wipe) {
        if (r < lo || hi < l) return;
        if (l <= lo && hi <= r) {
            apply(x, add, Math.max(add, 0), wipe);
            return;
        }
        push(x);
        int mid = (lo + hi) / 2;
        update(2 * x, lo, mid, l, r, add, wipe);
        update(2 * x + 1, mid + 1, hi, l, r, add, wipe);
        cur[x] = Math.max(cur[2 * x], cur[2 * x + 1]);
        best[x] = Math.max(best[2 * x], best[2 * x + 1]);
    }

    static long ask(int x, int lo, int hi, int l, int r) {
        if (r < lo || hi < l) return Long.MIN_VALUE;
        if (l <= lo && hi <= r) return best[x];
        push(x);
        int mid = (lo + hi) / 2;
        return Math.max(ask(2 * x, lo, mid, l, r), ask(2 * x + 1, mid + 1, hi, l, r));
    }

    // Each event is {1, l, r, v}, {2, l, r} or {3, l, r}. Return the answers in order.
    static List<Long> jamRecords(int n, long[] score, int[][] events) {
        int size = 1;
        while (size < n) size *= 2;
        cur = new long[2 * size];
        Arrays.fill(cur, -1000000000000000000L);
        System.arraycopy(score, 0, cur, size, n);
        for (int x = size - 1; x > 0; x--) cur[x] = Math.max(cur[2 * x], cur[2 * x + 1]);
        best = cur.clone();
        total = new long[2 * size];
        high = new long[2 * size];
        wiped = new boolean[2 * size];
        List<Long> out = new ArrayList<>();
        for (int[] event : events) {
            int kind = event[0], l = event[1], r = event[2];  // viz: event
            if (kind == 1) update(1, 1, size, l, r, event[3], false);
            else if (kind == 2) update(1, 1, size, l, r, 0, true);
            else out.add(ask(1, 1, size, l, r));
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt(), q = in.nextInt();
        long[] score = new long[n];
        for (int i = 0; i < n; i++) score[i] = i < k ? in.nextLong() : score[i - k];
        int[][] events = new int[q][];
        for (int i = 0; i < q; i++) {
            int kind = in.nextInt();
            events[i] = new int[kind == 1 ? 4 : 3];
            events[i][0] = kind;
            for (int j = 1; j < events[i].length; j++) events[i][j] = in.nextInt();
        }
        StringBuilder sb = new StringBuilder();
        for (long a : jamRecords(n, score, events)) sb.append(a).append('\n');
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
