import java.io.*;
import java.util.*;

public class Main {
    static final int NEVER = 1000000000;
    static int[] up, top, depth;  // of a cave: where it was dug from, the head of its chain, its depth in the chain
    static int[] first, length;  // of a head: its tree has the nodes first + 1, first + 2, ...; the caves of its chain
    static int[] winner, alarm;  // of a tree node: the hottest cave, and the minute at which something below can turn
    static long[] start, speed;  // the heat of a cave at minute t is start + speed * t
    static long now;

    static long heat(int x) {
        return start[x] + speed[x] * now;
    }

    // The match at node i between the winners of its two halves.
    static void play(int o, int i) {
        int j = o + 2 * i, x = winner[j], y = winner[j + 1];
        long lead = heat(x) - heat(y);
        if (lead < 0 || (lead == 0 && speed[y] > speed[x])) {
            x = winner[j + 1];
            y = winner[j];
            lead = -lead;
        }
        long soon = Math.min(alarm[j], alarm[j + 1]);
        if (speed[y] > speed[x]) soon = Math.min(soon, now + lead / (speed[y] - speed[x]) + 1);  // the first minute at which y is hotter
        winner[o + i] = x;
        alarm[o + i] = (int) soon;
    }

    static void repair(int o, int i) {
        if (alarm[o + i] > now) return;
        repair(o, 2 * i);
        repair(o, 2 * i + 1);
        play(o, i);
    }

    // The largest heat at the depths i..j of the chain of h.
    static long hottest(int h, int i, int j) {
        int o = first[h];
        long best = Long.MIN_VALUE;
        for (i += length[h], j += length[h] + 1; i < j; i >>= 1, j >>= 1) {
            if ((i & 1) == 1) {
                repair(o, i);
                best = Math.max(best, heat(winner[o + i++]));
            }
            if ((j & 1) == 1) {
                repair(o, --j);
                best = Math.max(best, heat(winner[o + j]));
            }
        }
        return best;
    }

    // p[i] is the cave from which cave i was dug. ops[i] is {1, v, r} or {2, u, v}, at minute i + 1.
    // Return the answers in order.
    static long[] hottestOnRoute(int n, int[] p, int[][] ops) {
        up = p;
        int[] under = new int[n + 1], heavy = new int[n + 1];
        top = new int[n + 1];
        depth = new int[n + 1];
        first = new int[n + 1];
        length = new int[n + 1];
        winner = new int[2 * n + 2];
        alarm = new int[2 * n + 2];
        Arrays.fill(alarm, NEVER);
        start = new long[n + 1];
        speed = new long[n + 1];
        now = 0;
        for (int v = n; v > 1; v--) {
            under[v]++;
            under[p[v]] += under[v];
        }
        for (int v = 2; v <= n; v++) {
            if (heavy[p[v]] == 0 || under[v] > under[heavy[p[v]]]) heavy[p[v]] = v;
        }
        int o = 0;
        for (int h = 1; h <= n; h++) {
            if (top[h] != 0) continue;
            int s = 0;
            for (int v = h; v != 0; v = heavy[v]) {
                top[v] = h;
                depth[v] = s++;
            }
            for (int v = h; v != 0; v = heavy[v]) winner[o + s + depth[v]] = v;
            for (int i = s - 1; i > 0; i--) winner[o + i] = winner[o + 2 * i];
            first[h] = o;
            length[h] = s;
            o += 2 * s;
        }
        long[] answers = new long[ops.length];
        int count = 0;
        for (int[] op : ops) {
            now++;
            int u = op[1], v = op[2];
            if (op[0] == 1) {
                start[u] += (speed[u] - v) * now;
                speed[u] = v;  // viz: change
                int h = top[u];
                for (int i = (length[h] + depth[u]) >> 1; i > 0; i >>= 1) play(first[h], i);
            } else {
                long best = Long.MIN_VALUE;
                while (top[u] != top[v]) {
                    if (top[u] < top[v]) {
                        int other = u;
                        u = v;
                        v = other;
                    }
                    best = Math.max(best, hottest(top[u], 0, depth[u]));
                    u = up[top[u]];
                }
                best = Math.max(best, hottest(top[u], Math.min(depth[u], depth[v]), Math.max(depth[u], depth[v])));
                answers[count++] = best;  // viz: ask
            }
        }
        return Arrays.copyOf(answers, count);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] p = new int[n + 1];
        for (int i = 2; i <= n; i++) p[i] = in.nextInt();
        int[][] ops = new int[q][3];
        for (int[] op : ops) {
            for (int j = 0; j < 3; j++) op[j] = in.nextInt();
        }
        StringBuilder text = new StringBuilder();
        for (long x : hottestOnRoute(n, p, ops)) text.append(x).append('\n');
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
