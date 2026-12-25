import java.io.*;
import java.util.*;

public class Main {
    static final int CAP = 40005;
    static int[] left = new int[CAP], right = new int[CAP], pri = new int[CAP];
    static long[] first = new long[CAP], step = new long[CAP], run = new long[CAP], size = new long[CAP], total = new long[CAP];
    static boolean[] flag = new boolean[CAP];
    static int used = 0;
    static java.util.Random dice = new java.util.Random(12345);

    static int make(long a, long d, long c) {
        used++;
        pri[used] = dice.nextInt();
        first[used] = a;
        step[used] = d;
        run[used] = c;
        size[used] = c;
        total[used] = c * a + d / 2 * c * (c - 1);
        return used;
    }

    static void flip(int t) {
        if (t == 0) return;
        flag[t] = !flag[t];
        int x = left[t];
        left[t] = right[t];
        right[t] = x;
        first[t] += step[t] * (run[t] - 1);
        step[t] = -step[t];
    }

    static void push(int t) {
        if (flag[t]) {
            flip(left[t]);
            flip(right[t]);
            flag[t] = false;
        }
    }

    static void pull(int t) {
        size[t] = size[left[t]] + size[right[t]] + run[t];
        total[t] = total[left[t]] + total[right[t]] + run[t] * first[t] + step[t] / 2 * run[t] * (run[t] - 1);
    }

    static int join(int a, int b) {
        if (a == 0) return b;
        if (b == 0) return a;
        if (pri[a] < pri[b]) {
            push(a);
            right[a] = join(right[a], b);
            pull(a);
            return a;
        }
        push(b);
        left[b] = join(a, left[b]);
        pull(b);
        return b;
    }

    static int[] cut(int t, long k) {
        if (t == 0) return new int[] {0, 0};
        push(t);
        long before = size[left[t]];
        if (k <= before) {
            int[] p = cut(left[t], k);
            left[t] = p[1];
            pull(t);
            p[1] = t;
            return p;
        }
        if (k >= before + run[t]) {
            int[] p = cut(right[t], k - before - run[t]);
            right[t] = p[0];
            pull(t);
            p[0] = t;
            return p;
        }
        long at = k - before;
        int tail = make(first[t] + step[t] * at, step[t], run[t] - at);
        run[t] = at;
        int rest = right[t];
        right[t] = 0;
        pull(t);
        return new int[] {t, join(tail, rest)};
    }

    static long[] sunnySums(int n, int[][] actions) {
        int[] root = {make(1, 2, (n + 1) / 2), n > 1 ? make(2, 2, n / 2) : 0};
        int count = 0;
        for (int[] a : actions)
            if (a[0] == 3) count++;
        long[] answers = new long[count];
        int done = 0;
        for (int[] action : actions) {
            int kind = action[0], l = action[1], r = action[2];
            long[] lo = {l / 2, (l - 1) / 2}, hi = {(r + 1) / 2, r / 2};
            int[] head = new int[2], mid = new int[2], tail = new int[2];
            for (int side = 0; side < 2; side++) {
                int[] p = cut(root[side], lo[side]);
                int[] s = cut(p[1], hi[side] - lo[side]);
                head[side] = p[0];
                mid[side] = s[0];
                tail[side] = s[1];
            }
            if (kind == 1) {
                flip(mid[0]);
                flip(mid[1]);
            }
            if (kind == 2 || (kind == 1 && (r - l + 1) % 2 == 0)) {
                int x = mid[0];
                mid[0] = mid[1];
                mid[1] = x;
            }
            if (kind == 3) answers[done++] = total[mid[l % 2 == 1 ? 0 : 1]];
            for (int side = 0; side < 2; side++) root[side] = join(head[side], join(mid[side], tail[side]));  // viz: join
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[][] actions = new int[q][3];
        for (int i = 0; i < q; i++)
            for (int j = 0; j < 3; j++) actions[i][j] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (long v : sunnySums(n, actions)) out.append(v).append('\n');
        System.out.print(out);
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
