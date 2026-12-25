import java.io.*;
import java.util.*;

public class Main {
    static int[] length;
    static int[] ordered;
    static long[] first;
    static long[] last;
    static long[] total;
    static long[] put;
    static long[] more;

    static void assign(int x, long v) {
        first[x] = v;
        last[x] = v;
        put[x] = v;
        total[x] = v * length[x];
        ordered[x] = 1;
        more[x] = 0;
    }

    static void add(int x, long v) {
        first[x] += v;
        last[x] += v;
        total[x] += v * length[x];
        more[x] += v;
    }

    static void push(int x) {
        if (put[x] >= 0) {
            assign(2 * x, put[x]);
            assign(2 * x + 1, put[x]);
            put[x] = -1;
        }
        if (more[x] > 0) {
            add(2 * x, more[x]);
            add(2 * x + 1, more[x]);
            more[x] = 0;
        }
    }

    static void pull(int x) {
        int a = 2 * x, b = 2 * x + 1;
        first[x] = first[a];
        last[x] = last[b];
        total[x] = total[a] + total[b];
        ordered[x] = ordered[a] == 1 && ordered[b] == 1 && last[a] <= first[b] ? 1 : 0;
    }

    /* slow: the latest time before this block. Returns the latest time after it. */
    static long follow(int x, int lo, int hi, int l, int r, long slow) {
        if (l <= lo && hi <= r && ordered[x] == 1) {
            if (slow <= first[x]) return last[x];
            if (slow >= last[x]) {
                assign(x, slow);
                return slow;
            }
        }
        push(x);
        int mid = (lo + hi) >> 1;
        if (l <= mid) slow = follow(2 * x, lo, mid, l, r, slow);
        if (r > mid) slow = follow(2 * x + 1, mid + 1, hi, l, r, slow);
        pull(x);
        return slow;
    }

    static void delay(int x, int lo, int hi, int l, int r, int v) {
        if (l <= lo && hi <= r) {
            add(x, v);
            return;
        }
        push(x);
        int mid = (lo + hi) >> 1;
        if (l <= mid) delay(2 * x, lo, mid, l, r, v);
        if (r > mid) delay(2 * x + 1, mid + 1, hi, l, r, v);
        pull(x);
    }

    static long ask(int x, int lo, int hi, int l, int r) {
        if (l <= lo && hi <= r) return total[x];
        push(x);
        int mid = (lo + hi) >> 1;
        long answer = 0;
        if (l <= mid) answer += ask(2 * x, lo, mid, l, r);
        if (r > mid) answer += ask(2 * x + 1, mid + 1, hi, l, r);
        return answer;
    }

    // gaps: n digits. Each event is {1, l, r, 0}, {2, l, r, v} or {3, l, r, 0}. Return the answers.
    static long[] exitTimes(String gaps, int[][] events) {
        int n = gaps.length(), q = events.length;
        int size = 1;
        while (size < n) size *= 2;
        length = new int[2 * size];
        Arrays.fill(length, 1);
        ordered = new int[2 * size];
        Arrays.fill(ordered, 1);
        first = new long[2 * size];
        last = new long[2 * size];
        total = new long[2 * size];
        put = new long[2 * size];
        Arrays.fill(put, -1);
        more = new long[2 * size];
        int now = 0;
        for (int i = 0; i < size; i++) {
            if (i < n) now += (gaps.charAt(i) - '0');
            first[size + i] = now;
            last[size + i] = now;
            total[size + i] = now;
        }
        for (int x = size - 1; x > 0; x--) {
            length[x] = 2 * length[2 * x];
            pull(x);
        }
        long[] out = new long[q];
        int used = 0;
        for (int e = 0; e < q; e++) {
            int l = events[e][1], r = events[e][2];  // viz: event
            if (events[e][0] == 1) follow(1, 1, size, l, r, -1);
            else if (events[e][0] == 2) delay(1, 1, size, l, r, events[e][3]);
            else out[used++] = ask(1, 1, size, l, r);
        }
        return Arrays.copyOf(out, used);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        String gaps = in.next();
        int[][] events = new int[q][4];
        for (int[] e : events) {
            for (int j = 0; j < 3; j++) e[j] = in.nextInt();
            if (e[0] == 2) e[3] = in.nextInt();
        }
        StringBuilder text = new StringBuilder();
        for (long x : exitTimes(gaps, events)) text.append(x).append('\n');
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
