import java.io.*;
import java.util.*;

public class Main {
    static int[] up, heavy, top, place;  // of a cave: where it was dug from, the next cave of its chain, the head of its chain, its place there
    static int[] base, width, lane;  // of a head: where its tree starts, its leaves; of a leaf: its cave
    static int[] many, side, seat;  // of a cave: how many side caves it has, where their contest starts; of a side cave: its seat
    static long[] win;  // the contests of the side caves: the winner of cave v is at side[v] + 1
    static long[] lead, extra;  // of a block: its smallest lead, and what was added to the whole block
    static long step;  // a key is pull * step - number, so a larger key is the cave that the smoke prefers

    static void pullUp(int b, int x) {
        long near = lead[b + 2 * x], other = lead[b + 2 * x + 1];
        lead[b + x] = (near < other ? near : other) + extra[b + x];
    }

    // The leads at the places i..j of the chain with head h grow by x.
    static void addLead(int h, int i, int j, long x) {
        int b = base[h], l = width[h] + i, r = width[h] + j;
        int lo = l >> 1, hi = r >> 1;
        while (l <= r) {
            if ((l & 1) == 1) {
                lead[b + l] += x;
                extra[b + l] += x;
                l++;
            }
            if ((r & 1) == 0) {
                lead[b + r] += x;
                extra[b + r] += x;
                r--;
            }
            l >>= 1;
            r >>= 1;
        }
        while (lo > 0) {
            pullUp(b, lo);
            if (hi != lo) pullUp(b, hi);
            lo >>= 1;
            hi >>= 1;
        }
    }

    // The key of the side cave c grows by x.
    static void changeSide(int c, long x) {
        int v = up[c];
        int s = side[v], i = many[v] + seat[c];
        long before = win[s + 1];
        win[s + i] += x;
        for (i >>= 1; i > 0; i >>= 1) {
            long one = win[s + 2 * i], two = win[s + 2 * i + 1];
            win[s + i] = one > two ? one : two;
        }
        if (win[s + 1] != before) addLead(top[v], place[v], place[v], before - win[s + 1]);
    }

    // All keys at the places i..j of the chain with head h grow by x.
    static void change(int h, int i, int j, long x) {
        int start = i > 0 ? i - 1 : 0;
        if (start < j) addLead(h, start, j - 1, x);
        if (i == 0 && h != 1) changeSide(h, x);
    }

    static int stopOf(int v) {
        while (true) {
            int b = base[top[v]], size = width[top[v]];
            int x = size + place[v];
            long above = 0;  // what was added to the blocks around block x
            for (int y = x >> 1; y > 0; y >>= 1) above += extra[b + y];
            while (lead[b + x] + above >= 0) {  // go right to a block with a negative lead
                while ((x & 1) == 1) {
                    x >>= 1;
                    above -= extra[b + x];
                }
                x++;
            }
            while (x < size) {  // and to its first cave with a negative lead
                above += extra[b + x];
                x *= 2;
                if (lead[b + x + 1] + above < 0) x++;
            }
            v = lane[b + x];
            if (heavy[v] == 0) return v;
            long rest = win[side[v] + 1] % step;
            v = (int)(rest > 0 ? step - rest : -rest);
        }
    }

    // p[i] is the cave from which cave i was dug, a[i] its pull at the start. ops[i] is {1, u, v, x}, {2, v, x} or {3, v}.
    // Return the answers in order.
    static int[] smokeStops(int n, int[] p, int[] a, int[][] ops) {
        int q = ops.length;
        int[] answers = new int[q];
        int count = 0;
        step = n + 1;
        long far = 4000000000000000L;
        int[] under = new int[n + 1];
        int[] len = new int[n + 1];
        up = new int[n + 1];
        heavy = new int[n + 1];
        top = new int[n + 1];
        place = new int[n + 1];
        base = new int[n + 1];
        width = new int[n + 1];
        many = new int[n + 1];
        side = new int[n + 1];
        seat = new int[n + 1];
        for (int v = n; v > 0; v--) {
            under[v]++;
            if (v > 1) {
                up[v] = p[v];
                under[p[v]] += under[v];
            }
        }
        for (int v = 2; v <= n; v++) {
            if (heavy[p[v]] == 0 || under[v] > under[heavy[p[v]]]) heavy[p[v]] = v;
        }
        for (int v = 1; v <= n; v++) {
            if (v > 1 && heavy[p[v]] == v) {
                top[v] = top[p[v]];
                place[v] = place[p[v]] + 1;
            } else {
                top[v] = v;
                if (v > 1) seat[v] = many[p[v]]++;
            }
            len[top[v]]++;
        }
        int cells = 0, seats = 0;
        for (int v = 1; v <= n; v++) {
            side[v] = seats;
            seats += 2 * many[v];
            if (top[v] != v) continue;
            width[v] = 1;
            while (width[v] < len[v]) width[v] *= 2;
            base[v] = cells;
            cells += 2 * width[v];
        }
        win = new long[seats + 2];
        lead = new long[cells];
        extra = new long[cells];
        lane = new int[cells];
        Arrays.fill(lead, 0, cells, far);
        for (int v = 2; v <= n; v++) {
            if (top[v] == v) win[side[p[v]] + many[p[v]] + seat[v]] = a[v] * step - v;
        }
        for (int v = 1; v <= n; v++) {
            int s = side[v], x = base[top[v]] + width[top[v]] + place[v];
            for (int i = many[v] - 1; i > 0; i--) win[s + i] = win[s + 2 * i] > win[s + 2 * i + 1] ? win[s + 2 * i] : win[s + 2 * i + 1];
            lane[x] = v;
            if (heavy[v] == 0) {
                lead[x] = -far;  // the smoke stops here at the latest
            } else if (many[v] > 0) {
                lead[x] = a[heavy[v]] * step - heavy[v] - win[s + 1];
            }
        }
        for (int v = 1; v <= n; v++) {
            if (top[v] != v) continue;
            for (int x = width[v] - 1; x > 0; x--) pullUp(base[v], x);
        }
        for (int t = 0; t < q; t++) {
            int u = ops[t][1], v = ops[t][2];
            if (ops[t][0] == 1) {
                long x = ops[t][3] * step;
                while (top[u] != top[v]) {
                    if (top[u] < top[v]) {
                        int w = u;
                        u = v;
                        v = w;
                    }
                    change(top[u], 0, place[u], x);
                    u = up[top[u]];
                }
                int i = place[u] < place[v] ? place[u] : place[v];
                change(top[u], i, place[u] + place[v] - i, x);  // viz: route
            } else if (ops[t][0] == 2) {
                change(top[u], place[u], place[u], v * step);  // viz: part
            } else {
                answers[count++] = stopOf(u);  // viz: ask
            }
        }
        return Arrays.copyOf(answers, count);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] p = new int[n + 1];
        for (int i = 2; i <= n; i++) p[i] = in.nextInt();
        int[] a = new int[n + 1];
        for (int i = 1; i <= n; i++) a[i] = in.nextInt();
        int[] need = {0, 4, 3, 2};  // how many numbers a line of each kind has
        int[][] ops = new int[q][5];
        for (int[] op : ops) {
            op[0] = in.nextInt();
            for (int j = 1; j < need[op[0]]; j++) op[j] = in.nextInt();
        }
        StringBuilder text = new StringBuilder();
        for (int x : smokeStops(n, p, a, ops)) text.append(x).append('\n');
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
