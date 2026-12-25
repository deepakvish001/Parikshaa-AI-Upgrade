import java.io.*;
import java.util.*;

public class Main {
    static long[] grow;
    static long[] fix;
    static long[] wake;
    static long[] last;
    static long[] small;
    static long[] second;
    static long[] above;
    static int[] many;
    static int[] live;

    /* The sum of a block with one common last cleaning, and the minute when it stops being a straight line. */
    static void refresh(int x) {
        if (live[x] == 1) {
            grow[x] = many[x];
            fix[x] = above[x] - many[x] * last[x];
            wake[x] = last[x] + second[x];
        } else {
            grow[x] = 0;
            fix[x] = above[x] + (many[x] > 0 ? many[x] * small[x] : 0);
            wake[x] = last[x] + small[x];
        }
    }

    static void pull(int x) {
        int a = 2 * x, b = 2 * x + 1;
        if (last[a] < 0 || last[a] != last[b]) {
            last[x] = -1;
            grow[x] = grow[a] + grow[b];
            fix[x] = fix[a] + fix[b];
            wake[x] = wake[a] < wake[b] ? wake[a] : wake[b];
            return;
        }
        long p = live[a] == 1 ? -1 : small[a], q = live[b] == 1 ? -1 : small[b];
        if (p > q) {
            a = 2 * x + 1;
            b = 2 * x;
            long keep = p;
            p = q;
            q = keep;
        }
        last[x] = last[a];
        small[x] = small[a];
        live[x] = live[a];
        many[x] = many[a];
        above[x] = above[a] + above[b];
        if (p == q) {
            many[x] += many[b];
            q = second[b];
        } else if (many[b] > 0) {
            above[x] += many[b] * q;
        }
        second[x] = second[a] < q ? second[a] : q;
        refresh(x);
    }

    static void push(int x) {
        if (last[x] < 0) return;
        int a = 2 * x, b = 2 * x + 1;
        long p = live[a] == 1 ? -1 : small[a], q = live[b] == 1 ? -1 : small[b];
        if (p <= q) {
            small[a] = small[x];
            live[a] = live[x];
        }
        if (q <= p || many[b] > 0) {
            small[b] = small[x];
            live[b] = live[x];
        }
        last[a] = last[x];
        last[b] = last[x];
        refresh(a);
        refresh(b);
    }

    static void advance(int x, int now) {
        if (last[x] >= 0 && last[x] + second[x] > now) {
            live[x] = 1;
            refresh(x);
            return;
        }
        push(x);
        if (wake[2 * x] <= now) advance(2 * x, now);
        if (wake[2 * x + 1] <= now) advance(2 * x + 1, now);
        pull(x);
    }

    static void clean(int x, int lo, int hi, int l, int r, int now) {
        if (l <= lo && hi <= r && last[x] >= 0) {
            if (live[x] == 1) {
                live[x] = 0;
                small[x] = now - last[x];
            }
            last[x] = now;
            refresh(x);
            return;
        }
        push(x);
        int mid = (lo + hi) >> 1;
        if (l <= mid) clean(2 * x, lo, mid, l, r, now);
        if (r > mid) clean(2 * x + 1, mid + 1, hi, l, r, now);
        pull(x);
    }

    static long ask(int x, int lo, int hi, int l, int r, int now) {
        if (l <= lo && hi <= r) return grow[x] * now + fix[x];
        push(x);
        int mid = (lo + hi) >> 1;
        long answer = 0;
        if (l <= mid) answer += ask(2 * x, lo, mid, l, r, now);
        if (r > mid) answer += ask(2 * x + 1, mid + 1, hi, l, r, now);
        return answer;
    }

    // old: n digits. Each event is {1, t, l, r} or {2, t, l, r}. Return the answers.
    static long[] drySpells(String old, int[][] events) {
        int n = old.length(), q = events.length;
        int size = 1;
        while (size < n) size *= 2;
        grow = new long[2 * size];
        fix = new long[2 * size];
        wake = new long[2 * size];
        Arrays.fill(wake, 1000000000000000L);
        last = new long[2 * size];
        small = new long[2 * size];
        Arrays.fill(small, 1000000000000000L);
        second = new long[2 * size];
        Arrays.fill(second, 1000000000000000L);
        above = new long[2 * size];
        many = new int[2 * size];
        live = new int[2 * size];
        for (int i = 0; i < n; i++) {
            small[size + i] = (old.charAt(i) - '0');
            many[size + i] = 1;
            refresh(size + i);
        }
        for (int x = size - 1; x > 0; x--) pull(x);
        long[] out = new long[q];
        int used = 0;
        for (int e = 0; e < q; e++) {
            int now = events[e][1], l = events[e][2], r = events[e][3];  // viz: event
            if (wake[1] <= now) advance(1, now);
            if (events[e][0] == 1) clean(1, 1, size, l, r, now);
            else out[used++] = ask(1, 1, size, l, r, now);
        }
        return Arrays.copyOf(out, used);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        String old = in.next();
        int[][] events = new int[q][4];
        for (int[] e : events) {
            for (int j = 0; j < 4; j++) e[j] = in.nextInt();
        }
        StringBuilder text = new StringBuilder();
        for (long x : drySpells(old, events)) text.append(x).append('\n');
        System.out.print(text);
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
