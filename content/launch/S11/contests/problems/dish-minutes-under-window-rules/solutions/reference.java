import java.io.*;
import java.util.*;

public class Main {
static int[] first, next, to, room;
static long[] price;
static int arcs;

static void one(int a, int b, int r, long p) {
    to[arcs] = b;
    room[arcs] = r;
    price[arcs] = p;
    next[arcs] = first[a];
    first[a] = arcs++;
}

static void arc(int a, int b, int r, long p) {
    one(a, b, r, p);
    one(b, a, 0, -p);
}

    // rules[j] = {l, r, lo, hi}. Return the best worth, or null when there is no plan.
    static Long bestPlan(int[] u, int[] g, int[][] rules) {
        int n = u.length, source = n + 1, sink = n + 2, size = n + 3;
        int limit = 2 * (2 * n + 2 * rules.length + n + 1);
        first = new int[size];
        Arrays.fill(first, -1);
        next = new int[limit];
        to = new int[limit];
        room = new int[limit];
        price = new long[limit];
        arcs = 0;
        final int BIG = 1000000000;
        for (int t = 1; t <= n; t++) {
            arc(t - 1, t, BIG, u[t - 1]);
            arc(t, t - 1, BIG, 0);
        }
        for (int[] q : rules) {
            arc(q[0] - 1, q[1], BIG, q[3]);
            arc(q[1], q[0] - 1, BIG, -q[2]);
        }
        for (int v = 0; v <= n; v++) {
            int b = (v > 0 ? g[v - 1] : 0) - (v < n ? g[v] : 0);
            if (b > 0) arc(v, sink, b, 0);
            else if (b < 0) arc(source, v, -b, 0);
        }
        long[] pi = new long[size];
        boolean changed = true;
        for (int round = 0; round <= size && changed; round++) {
            changed = false;
            for (int a = 0; a < size; a++)
                for (int e = first[a]; e >= 0; e = next[e])
                    if (room[e] > 0 && pi[a] + price[e] < pi[to[e]]) {
                        pi[to[e]] = pi[a] + price[e];
                        changed = true;
                    }
        }
        if (changed) return null;
        long total = 0;
        final long FAR = 1000000000000000000L;
        long[] dist = new long[size];
        int[] come = new int[size];
        boolean[] done = new boolean[size];
        while (true) {
            Arrays.fill(dist, FAR);
            Arrays.fill(done, false);
            dist[source] = 0;
            while (true) {
                int a = -1;
                for (int v = 0; v < size; v++)
                    if (!done[v] && dist[v] < FAR && (a < 0 || dist[v] < dist[a])) a = v;
                if (a < 0) break;
                done[a] = true;
                for (int e = first[a]; e >= 0; e = next[e]) {
                    if (room[e] == 0) continue;
                    int b = to[e];
                    long nd = dist[a] + pi[a] + price[e] - pi[b];
                    if (nd < dist[b]) {
                        dist[b] = nd;
                        come[b] = e;
                    }
                }
            }
            if (dist[sink] == FAR) break;
            for (int v = 0; v < size; v++)
                if (dist[v] < FAR) pi[v] += dist[v];
            int add = BIG;
            for (int v = sink; v != source; v = to[come[v] ^ 1]) add = Math.min(add, room[come[v]]);
            for (int v = sink; v != source; v = to[come[v] ^ 1]) {
                room[come[v]] -= add;
                room[come[v] ^ 1] += add;
            }
            total += add * pi[sink];  // viz: push
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] u = new int[n], g = new int[n];
        for (int i = 0; i < n; i++) u[i] = in.nextInt();
        for (int i = 0; i < n; i++) g[i] = in.nextInt();
        int[][] rules = new int[m][4];
        for (int[] q : rules)
            for (int j = 0; j < 4; j++) q[j] = in.nextInt();
        Long best = bestPlan(u, g, rules);
        System.out.println(best == null ? "NO" : String.valueOf(best));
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
