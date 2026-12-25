import java.io.*;
import java.util.*;

public class Main {
    static int[] to = new int[20000];
    static long[] cap = new long[20000];
    static int[] nextArc = new int[20000];
    static int[] head, level, start;
    static int arcs = 0, sink;

    static void one(int u, int v, long c) {
        to[arcs] = v;
        cap[arcs] = c;
        nextArc[arcs] = head[u];
        head[u] = arcs++;
    }

    static void link(int u, int v, long forward, long backward) {
        one(u, v, forward);
        one(v, u, backward);
    }

    static long push(int u, long most) {
        if (u == sink) return most;
        for (; start[u] >= 0; start[u] = nextArc[start[u]]) {
            int e = start[u];
            int v = to[e];
            if (cap[e] > 0 && level[v] == level[u] + 1) {
                long got = push(v, Math.min(most, cap[e]));
                if (got > 0) {
                    cap[e] -= got;
                    cap[e ^ 1] += got;
                    return got;
                }
            }
        }
        level[u] = -1;
        return 0;
    }

    static long flow(int source, int target) {
        sink = target;
        long total = 0;
        int n = head.length;
        while (true) {
            Arrays.fill(level, -1);
            level[source] = 0;
            int[] queue = new int[n];
            int size = 1;
            queue[0] = source;
            for (int h = 0; h < size; h++) {
                int u = queue[h];
                for (int e = head[u]; e >= 0; e = nextArc[e]) {
                    if (cap[e] > 0 && level[to[e]] < 0) {
                        level[to[e]] = level[u] + 1;
                        queue[size++] = to[e];
                    }
                }
            }
            if (level[sink] < 0) return total;  // viz: round
            start = head.clone();
            long got;
            while ((got = push(source, Long.MAX_VALUE)) > 0) {
                total += got;  // viz: push
            }
        }
    }

    // Every table is flat, row by row: day and night have R*C numbers, right R*(C-1), down (R-1)*C, corner (R-1)*(C-1).
    static long cheapestPlan(int R, int C, int[] day, int[] night, int[] right, int[] down, int[] corner) {
        head = new int[R * C + 2];
        level = new int[R * C + 2];
        Arrays.fill(head, -1);
        arcs = 0;
        int source = R * C, target = R * C + 1;
        long base = 0;
        for (int i = 0; i < R; i++) {
            for (int j = 0; j < C; j++) {
                int v = i * C + j;
                long zero = day[v], other = night[v];
                if ((i + j) % 2 == 1) {
                    zero = night[v];
                    other = day[v];
                }
                long low = Math.min(zero, other);
                base += low;
                if (other > low) link(source, v, other - low, 0);
                if (zero > low) link(v, target, zero - low, 0);
                if (j + 1 < C) link(v, v + 1, right[i * (C - 1) + j], right[i * (C - 1) + j]);
                if (i + 1 < R) link(v, v + C, down[v], down[v]);
                if (i + 1 < R && j + 1 < C) {
                    long w = corner[i * (C - 1) + j];
                    link(v, v + C + 1, w, w);
                    link(v + 1, v + C, w, w);
                }
            }
        }
        return base + flow(source, target);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int R = in.nextInt(), C = in.nextInt();
        int[][] tables = {new int[R * C], new int[R * C], new int[R * (C - 1)], new int[(R - 1) * C], new int[(R - 1) * (C - 1)]};
        for (int[] table : tables)
            for (int i = 0; i < table.length; i++) table[i] = in.nextInt();
        System.out.println(cheapestPlan(R, C, tables[0], tables[1], tables[2], tables[3], tables[4]));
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
