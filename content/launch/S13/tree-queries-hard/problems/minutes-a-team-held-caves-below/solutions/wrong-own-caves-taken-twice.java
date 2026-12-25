import java.io.*;
import java.util.*;

public class Main {
    static int[] top, pos;  // of a cave: the head of its heavy chain, its place; a part below is a range of places
    static int[] mark;  // 16 places in each number: does a piece start here?
    static int[] until, team;  // of the start of a piece: its last place, and whose it is (0: nobody's)
    static int[] kind, from, to, when, who;  // the news: 1 won, -1 lost, 0 a question; the places, the minute, the question
    static int[] first, last, after;  // the news of one team as a list in the order of time
    static int news, caves;
    static long[] tree;  // 4 numbers a cell: steps of the rate and of what is paid, alone and times the place

    static void note(int c, int s, int i, int j, int t, int w) {
        news++;
        kind[news] = s;
        from[news] = i;
        to[news] = j;
        when[news] = t;
        who[news] = w;
        if (first[c] == 0) {
            first[c] = news;
        } else {
            after[last[c]] = news;
        }
        last[c] = news;
    }

    // The start of the piece in which place i lies.
    static int pieceAt(int i) {
        int w = i >> 4;
        int bits = mark[w] & ((2 << (i & 15)) - 1);
        while (bits == 0) {
            w--;
            bits = mark[w];
        }
        int b = 15;
        while ((bits >> b) == 0) b--;
        return 16 * w + b;
    }

    // Team c takes the places i..j of one chain at minute t.
    static void take(int i, int j, int c, int t) {
        int x = pieceAt(i);
        if (x < i) {
            until[i] = until[x];
            team[i] = team[x];
            until[x] = i - 1;
            mark[i >> 4] |= 1 << (i & 15);
        }
        x = i;
        while (x <= j) {
            int e = until[x];
            if (e > j) {
                until[j + 1] = e;
                team[j + 1] = team[x];
                mark[(j + 1) >> 4] |= 1 << ((j + 1) & 15);
                e = j;
            }
            if (team[x] > 0 && team[x] != c) note(team[x], -1, x, e, t, 0);
            if (x > i) mark[x >> 4] ^= 1 << (x & 15);
            x = e + 1;
        }
        until[i] = j;
        team[i] = c;
        note(c, 1, i, j, t, 0);
    }

    static void put(int i, long s, long t) {
        long at = i;
        for (; i <= caves; i += i & -i) {
            tree[4 * i] += s;
            tree[4 * i + 1] += s * at;
            tree[4 * i + 2] += s * t;
            tree[4 * i + 3] += s * t * at;
        }
    }

    // The cave-minutes of the places 1..k at minute t.
    static long upTo(int k, long t) {
        long rate = 0, rateAt = 0, paid = 0, paidAt = 0;
        for (int i = k; i > 0; i &= i - 1) {
            rate += tree[4 * i];
            rateAt += tree[4 * i + 1];
            paid += tree[4 * i + 2];
            paidAt += tree[4 * i + 3];
        }
        return t * ((k + 1) * rate - rateAt) - ((k + 1) * paid - paidAt);
    }

    // p[i] is the cave from which cave i was dug. ops[i] is {1, t, u, v, c} or {2, t, v, c}.
    // Return the answers in order.
    static long[] caveMinutes(int n, int[] p, int[][] ops) {
        int q = ops.length;
        long[] answers = new long[q];
        int count = 0;
        caves = n;
        int[] under = new int[n + 1];
        int[] heavy = new int[n + 1];
        int[] free = new int[n + 1];
        int[] len = new int[n + 1];
        top = new int[n + 1];
        pos = new int[n + 1];
        for (int v = n; v > 0; v--) {
            under[v]++;
            if (v > 1) under[p[v]] += under[v];
        }
        for (int v = 2; v <= n; v++) {
            if (heavy[p[v]] == 0 || under[v] > under[heavy[p[v]]]) heavy[p[v]] = v;
        }
        pos[1] = 1;
        for (int v = 1; v <= n; v++) {
            if (v > 1 && heavy[p[v]] == v) {
                top[v] = top[p[v]];
            } else {
                top[v] = v;
                if (v > 1) {
                    pos[v] = free[p[v]];
                    free[p[v]] += under[v];
                }
            }
            len[top[v]]++;
            if (heavy[v] != 0) {
                pos[heavy[v]] = pos[v] + 1;
                free[v] = pos[v] + 1 + under[heavy[v]];
            }
        }
        mark = new int[(n >> 4) + 1];
        until = new int[n + 2];
        team = new int[n + 2];
        for (int v = 1; v <= n; v++) {
            if (top[v] != v) continue;
            until[pos[v]] = pos[v] + len[v] - 1;
            mark[pos[v] >> 4] |= 1 << (pos[v] & 15);
        }
        int most = q + 1;  // a takeover on one chain makes at most 3 pieces, and each piece is lost once
        for (int t = 0; t < q; t++) {
            if (ops[t][0] == 2) continue;
            int u = ops[t][2], v = ops[t][3];
            most += 4;
            while (top[u] != top[v]) {
                if (top[u] > top[v]) {
                    u = p[top[u]];
                } else {
                    v = p[top[v]];
                }
                most += 4;
            }
        }
        kind = new int[most];
        from = new int[most];
        to = new int[most];
        when = new int[most];
        who = new int[most];
        after = new int[most];
        first = new int[n + 1];
        last = new int[n + 1];
        news = 0;
        int asked = 0;
        for (int i = 0; i < q; i++) {
            int t = ops[i][1], u = ops[i][2], v = ops[i][3], c = ops[i][4];
            if (ops[i][0] == 1) {
                while (top[u] != top[v]) {
                    if (top[u] < top[v]) {
                        int w = u;
                        u = v;
                        v = w;
                    }
                    take(pos[top[u]], pos[u], c, t);
                    u = p[top[u]];
                }
                int low = pos[u] < pos[v] ? pos[u] : pos[v];
                take(low, pos[u] + pos[v] - low, c, t);  // viz: take
            } else {
                note(v, 0, pos[u], pos[u] + under[u] - 1, t, asked);
                asked++;  // viz: ask
            }
        }
        tree = new long[4 * n + 4];
        long[] result = new long[asked];
        for (int c = 1; c <= n; c++) {
            for (int e = first[c]; e != 0; e = after[e]) {
                if (kind[e] != 0) {
                    put(from[e], kind[e], when[e]);
                    put(to[e] + 1, -kind[e], when[e]);
                } else {
                    result[who[e]] = upTo(to[e], when[e]) - upTo(from[e] - 1, when[e]);  // viz: solve
                }
            }
            for (int e = first[c]; e != 0; e = after[e]) {  // clean the tree for the next team
                if (kind[e] == 0) continue;
                put(from[e], -kind[e], when[e]);
                put(to[e] + 1, kind[e], when[e]);
            }
        }
        for (int i = 0; i < asked; i++) answers[count++] = result[i];
        return Arrays.copyOf(answers, count);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] p = new int[n + 1];
        for (int i = 2; i <= n; i++) p[i] = in.nextInt();
        int[] need = {0, 5, 4};  // how many numbers a line of each kind has
        int[][] ops = new int[q][5];
        for (int[] op : ops) {
            op[0] = in.nextInt();
            for (int j = 1; j < need[op[0]]; j++) op[j] = in.nextInt();
        }
        StringBuilder text = new StringBuilder();
        for (long x : caveMinutes(n, p, ops)) text.append(x).append('\n');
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
