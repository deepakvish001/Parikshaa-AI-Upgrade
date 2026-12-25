import java.io.*;
import java.util.*;

public class Main {
    static long[] top;
    static long[] second;
    static long[] marks;
    static long[] big;
    static long[] rest;
    static int[] many;
    static int[] fresh;

    static void pull(int x) {
        int a = 2 * x, b = 2 * x + 1;
        marks[x] = marks[a] + marks[b];
        if (top[a] < top[b]) {
            a = 2 * x + 1;
            b = 2 * x;
        }
        top[x] = top[a];
        many[x] = many[a];
        long other = top[b];
        if (top[a] == top[b]) {
            many[x] += many[b];
            other = second[b];
        }
        second[x] = second[a] > other ? second[a] : other;
    }

    /* g for the largest group of block x, o for all others, e new marks for the largest group. */
    static void shift(int x, long g, long o, int e) {
        top[x] += g;
        second[x] += o;
        marks[x] += (long)e * many[x];
        big[x] += g;
        rest[x] += o;
        fresh[x] += e;
    }

    static void push(int x) {
        int a = 2 * x, b = 2 * x + 1;
        long p = top[a], q = top[b];
        if (p >= q) shift(a, big[x], rest[x], fresh[x]);
        else shift(a, rest[x], rest[x], 0);
        if (q >= p) shift(b, big[x], rest[x], fresh[x]);
        else shift(b, rest[x], rest[x], fresh[x]);
        big[x] = 0;
        rest[x] = 0;
        fresh[x] = 0;
    }

    static void change(int x, int lo, int hi, int l, int r, int v) {
        if (l <= lo && hi <= r) {
            if (top[x] + v <= 0) {
                shift(x, v, v, 0);
                return;
            }
            if (second[x] + v < 0) {
                shift(x, -top[x], v, 1);
                return;
            }
        }
        push(x);
        int mid = (lo + hi) >> 1;
        if (l <= mid) change(2 * x, lo, mid, l, r, v);
        if (r > mid) change(2 * x + 1, mid + 1, hi, l, r, v);
        pull(x);
    }

    static long ask(int x, int lo, int hi, int l, int r) {
        if (l <= lo && hi <= r) return marks[x];
        push(x);
        int mid = (lo + hi) >> 1;
        long answer = 0;
        if (l <= mid) answer += ask(2 * x, lo, mid, l, r);
        if (r > mid) answer += ask(2 * x + 1, mid + 1, hi, l, r);
        return answer;
    }

    // gaps: n digits. Each event is {1, l, r, v} or {2, l, r, 0}. Return the answers.
    static long[] floodMarks(String gaps, int[][] events) {
        int n = gaps.length(), q = events.length;
        int size = 1;
        while (size < n) size *= 2;
        top = new long[2 * size];
        Arrays.fill(top, -1000000000000000L);
        second = new long[2 * size];
        Arrays.fill(second, -1000000000000000L);
        marks = new long[2 * size];
        big = new long[2 * size];
        rest = new long[2 * size];
        many = new int[2 * size];
        fresh = new int[2 * size];
        for (int i = 0; i < n; i++) {
            top[size + i] = -(gaps.charAt(i) - '0');
            many[size + i] = 1;
        }
        for (int x = size - 1; x > 0; x--) pull(x);
        long[] out = new long[q];
        int used = 0;
        for (int e = 0; e < q; e++) {
            int l = events[e][1], r = events[e][2];  // viz: event
            if (events[e][0] == 1) change(1, 1, size, l, r, events[e][3]);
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
            if (e[0] == 1) e[3] = in.nextInt();
        }
        StringBuilder text = new StringBuilder();
        for (long x : floodMarks(gaps, events)) text.append(x).append('\n');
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
