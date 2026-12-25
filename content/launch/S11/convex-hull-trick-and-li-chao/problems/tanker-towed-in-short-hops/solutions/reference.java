import java.io.*;
import java.util.*;

public class Main {
    static final long BIG = 1000000000000000000L;

    static class Tree {
        final long[] xs, ms, bs;
        int[] nodes = new int[16];
        long[] oldM = new long[16], oldB = new long[16];
        int top = 0;

        Tree(long[] points) {
            xs = points;
            ms = new long[4 * points.length];
            bs = new long[4 * points.length];
            Arrays.fill(bs, BIG);
        }

        void insert(long m, long b) {
            int node = 1, lo = 0, hi = xs.length - 1;
            while (true) {
                int mid = (lo + hi) / 2;
                if (m * xs[mid] + b < ms[node] * xs[mid] + bs[node]) {
                    if (top == nodes.length) {
                        nodes = Arrays.copyOf(nodes, 2 * top);
                        oldM = Arrays.copyOf(oldM, 2 * top);
                        oldB = Arrays.copyOf(oldB, 2 * top);
                    }
                    nodes[top] = node;
                    oldM[top] = ms[node];
                    oldB[top] = bs[node];
                    top++;
                    long t = m; m = ms[node]; ms[node] = t;
                    t = b; b = bs[node]; bs[node] = t;
                }
                if (lo == hi) return;
                if (m * xs[lo] + b < ms[node] * xs[lo] + bs[node]) {
                    node = 2 * node;
                    hi = mid;
                } else {
                    node = 2 * node + 1;
                    lo = mid + 1;
                }
            }
        }

        void undo(int length) {
            while (top > length) {
                top--;
                ms[nodes[top]] = oldM[top];
                bs[nodes[top]] = oldB[top];
            }
        }

        long ask(int at) {
            long x = xs[at], best = BIG;
            int node = 1, lo = 0, hi = xs.length - 1;
            while (true) {
                best = Math.min(best, ms[node] * x + bs[node]);
                if (lo == hi) return best;
                int mid = (lo + hi) / 2;
                if (at <= mid) {
                    node = 2 * node;
                    hi = mid;
                } else {
                    node = 2 * node + 1;
                    lo = mid + 1;
                }
            }
        }
    }

    static long cheapestTow(int n, int w, long[] fee, long[] rate, long[] load) {
        long[] all = load.clone();
        Arrays.sort(all);
        int size = 0;
        for (int i = 0; i < n; i++) if (size == 0 || all[i] != all[size - 1]) all[size++] = all[i];
        long[] xs = Arrays.copyOf(all, size);
        Tree older = new Tree(xs), newer = new Tree(xs);
        long[] base = new long[n];
        int[] mark = new int[n];
        int first = 0, split = 0;
        long dp = 0;
        for (int i = 1; i < n; i++) {
            base[i - 1] = dp + fee[i - 1];
            newer.insert(rate[i - 1], base[i - 1]);
            while (first < i - w) {
                if (first == split) {
                    for (int j = i - 1; j >= first; j--) {
                        mark[j] = older.top;
                        older.insert(rate[j], base[j]);
                    }
                    split = i;
                    newer.undo(0);
                }
                older.undo(mark[first]);
                first++;
            }
            int at = Arrays.binarySearch(xs, load[i]);
            dp = Math.min(older.ask(at), newer.ask(at));  // viz: stop
        }
        return dp;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), w = in.nextInt();
        long[] fee = new long[n], rate = new long[n], load = new long[n];
        for (int i = 0; i < n; i++) fee[i] = in.nextLong();
        for (int i = 0; i < n; i++) rate[i] = in.nextLong();
        for (int i = 0; i < n; i++) load[i] = in.nextLong();
        System.out.println(cheapestTow(n, w, fee, rate, load));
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
