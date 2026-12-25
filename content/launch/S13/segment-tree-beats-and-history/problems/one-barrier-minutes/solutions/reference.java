import java.io.*;
import java.util.*;

public class Main {
    static int[] low, atLow, above, add;
    static long[] slow, timeLow, timeAbove;

    static void pull(int x) {
        slow[x] = slow[2 * x] + slow[2 * x + 1];
        low[x] = Math.min(low[2 * x], low[2 * x + 1]);
        atLow[x] = above[x] = 0;
        for (int c = 2 * x; c <= 2 * x + 1; c++) {
            if (low[c] == low[x]) {
                atLow[x] += atLow[c];
                above[x] += above[c];
            } else if (low[c] == low[x] + 1) {
                above[x] += atLow[c];
            }
        }
    }

    static void apply(int x, long lowTime, long aboveTime, int change) {
        slow[x] += lowTime * atLow[x] + aboveTime * above[x];
        timeLow[x] += lowTime;
        timeAbove[x] += aboveTime;
        low[x] += change;
        add[x] += change;
    }

    static void push(int x) {
        int least = Math.min(low[2 * x], low[2 * x + 1]);
        for (int c = 2 * x; c <= 2 * x + 1; c++) {
            int shift = low[c] - least;
            if (shift == 0) apply(c, timeLow[x], timeAbove[x], add[x]);
            else if (shift == 1) apply(c, timeAbove[x], 0, add[x]);
            else apply(c, 0, 0, add[x]);
        }
        timeLow[x] = timeAbove[x] = 0;
        add[x] = 0;
    }

    static void pass(long minutes) {
        if (low[1] == 1) apply(1, minutes, 0, 0);
        else if (low[1] == 0) apply(1, 0, minutes, 0);
    }

    static void update(int x, int lo, int hi, int l, int r, int change) {
        if (r < lo || hi < l) return;
        if (l <= lo && hi <= r) {
            apply(x, 0, 0, change);
            return;
        }
        push(x);
        int mid = (lo + hi) / 2;
        update(2 * x, lo, mid, l, r, change);
        update(2 * x + 1, mid + 1, hi, l, r, change);
        pull(x);
    }

    static long ask(int x, int lo, int hi, int l, int r) {
        if (r < lo || hi < l) return 0;
        if (l <= lo && hi <= r) return slow[x];
        push(x);
        int mid = (lo + hi) / 2;
        return ask(2 * x, lo, mid, l, r) + ask(2 * x + 1, mid + 1, hi, l, r);
    }

    // Each event is {1, t, l, r}, {2, t, k} or {3, t, l, r}. Return the answers in order.
    static List<Long> slowMinutes(int n, int[][] events) {
        int size = 1;
        while (size < n) size *= 2;
        low = new int[2 * size];
        atLow = new int[2 * size];
        above = new int[2 * size];
        add = new int[2 * size];
        slow = new long[2 * size];
        timeLow = new long[2 * size];
        timeAbove = new long[2 * size];
        for (int i = 0; i < size; i++) {
            if (i < n) atLow[size + i] = 1;
            else low[size + i] = 1000000000;
        }
        for (int x = size - 1; x > 0; x--) pull(x);
        List<Long> out = new ArrayList<>();
        int clock = 0;
        for (int[] event : events) {
            pass(event[1] - clock);  // viz: event
            clock = event[1];
            if (event[0] == 1) {
                update(1, 1, size, event[2], event[3], 1);
            } else if (event[0] == 2) {
                int[] team = events[event[2] - 1];
                update(1, 1, size, team[2], team[3], -1);
            } else {
                out.add(ask(1, 1, size, event[2], event[3]));
            }
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[][] events = new int[q][];
        for (int i = 0; i < q; i++) {
            int kind = in.nextInt();
            events[i] = new int[kind == 2 ? 3 : 4];
            events[i][0] = kind;
            for (int j = 1; j < events[i].length; j++) events[i][j] = in.nextInt();
        }
        StringBuilder sb = new StringBuilder();
        for (long a : slowMinutes(n, events)) sb.append(a).append('\n');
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
