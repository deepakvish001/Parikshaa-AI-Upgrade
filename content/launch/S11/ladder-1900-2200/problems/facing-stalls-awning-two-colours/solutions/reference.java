import java.io.*;
import java.util.*;

public class Main {
    static int[] head, next, to, level, at;
    static long[] cap;
    static int arcs, sink;

    static void arc(int x, int y, long size) {
        to[arcs] = y;
        cap[arcs] = size;
        next[arcs] = head[x];
        head[x] = arcs++;
    }

    static void join(int x, int y, long forward, long backward) {
        arc(x, y, forward);
        arc(y, x, backward);
    }

    static long push(int x, long limit) {
        if (x == sink) return limit;
        for (; at[x] >= 0; at[x] = next[at[x]]) {
            int e = at[x], y = to[e];
            if (cap[e] > 0 && level[y] == level[x] + 1) {
                long got = push(y, Math.min(limit, cap[e]));
                if (got > 0) {
                    cap[e] -= got;
                    cap[e ^ 1] += got;
                    return got;
                }
            }
        }
        return 0;
    }

    // north i costs nr[i] or nb[i], south j costs sr[j] or sb[j]; crossing k fines c[k] for equal colours.
    static long cheapestAwnings(int p, int q, int[] nr, int[] nb, int[] sr, int[] sb, int[] a, int[] b, int[] c) {
        sink = p + q + 1;
        int size = 4 * (p + q) + 2 * a.length;
        head = new int[sink + 1];
        next = new int[size];
        to = new int[size];
        cap = new long[size];
        level = new int[sink + 1];
        at = new int[sink + 1];
        arcs = 0;
        Arrays.fill(head, -1);
        for (int i = 0; i < p; i++) {
            join(0, i + 1, nb[i], 0);
            join(i + 1, sink, nr[i], 0);
        }
        for (int j = 0; j < q; j++) {
            join(0, p + j + 1, sr[j], 0);
            join(p + j + 1, sink, sb[j], 0);
        }
        for (int k = 0; k < a.length; k++) join(a[k], p + b[k], c[k], c[k]);
        long total = 0;
        int[] order = new int[sink + 1];
        while (true) {
            Arrays.fill(level, -1);
            level[0] = 0;
            order[0] = 0;
            int count = 1;
            for (int i = 0; i < count; i++) {
                int x = order[i];
                for (int e = head[x]; e >= 0; e = next[e])
                    if (cap[e] > 0 && level[to[e]] < 0) {
                        level[to[e]] = level[x] + 1;
                        order[count++] = to[e];
                    }
            }
            if (level[sink] < 0) return total;
            System.arraycopy(head, 0, at, 0, sink + 1);
            for (long got = push(0, Long.MAX_VALUE); got > 0; got = push(0, Long.MAX_VALUE))
                total += got;  // viz: push
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int p = in.nextInt(), q = in.nextInt(), m = in.nextInt();
        int[] nr = new int[p], nb = new int[p], sr = new int[q], sb = new int[q];
        int[] a = new int[m], b = new int[m], c = new int[m];
        for (int i = 0; i < p; i++) nr[i] = in.nextInt();
        for (int i = 0; i < p; i++) nb[i] = in.nextInt();
        for (int j = 0; j < q; j++) sr[j] = in.nextInt();
        for (int j = 0; j < q; j++) sb[j] = in.nextInt();
        for (int k = 0; k < m; k++) {
            a[k] = in.nextInt();
            b[k] = in.nextInt();
            c[k] = in.nextInt();
        }
        System.out.println(cheapestAwnings(p, q, nr, nb, sr, sb, a, b, c));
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
