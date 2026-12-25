import java.io.*;
import java.util.*;

public class Main {
    static int[] up, size;
    static long[] tag, seen;
    static List<List<int[]>> tree = new ArrayList<>();
    static int[] undo;
    static int top = 0;
    static int[][] events_;
    static int root(int x) {
        while (up[x] != x) x = up[x];
        return x;
    }
    static void cover(int m, int lo, int hi, int[] e) {
        for (lo += m, hi += m; lo < hi; lo >>= 1, hi >>= 1) {
            if ((lo & 1) == 1) tree.get(lo++).add(e);
            if ((hi & 1) == 1) tree.get(--hi).add(e);
        }
    }
    static void solve(int node, int lo, int hi) {
        if (lo >= events_.length) return;
        int mark = top;
        for (int[] e : tree.get(node)) {
            int x = root(e[0]), y = root(e[1]);
            if (x == y) continue;
            if (size[x] < size[y]) { int k = x; x = y; y = k; }
            up[y] = x;
            size[x] += size[y];
            seen[y] = tag[x];  // viz: join
            undo[top++] = y;
        }
        if (hi - lo == 1) {
            if (events_[lo][0] == 3) tag[root(events_[lo][1])] += events_[lo][2];  // viz: send
        } else {
            int mid = (lo + hi) / 2;
            solve(2 * node, lo, mid);
            solve(2 * node + 1, mid, hi);
        }
        while (top > mark) {
            int y = undo[--top];
            int x = up[y];
            tag[y] += tag[x] - seen[y];  // viz: split
            size[x] -= size[y];
            up[y] = y;
        }
    }
    // events[j] = {kind, a, b} with domes from 1. Return n totals.
    static long[] receivedTotals(int n, int[][] events) {
        int q = events.length, m = 1;
        while (m < q) m *= 2;
        for (int i = 0; i < 2 * m; i++) tree.add(new ArrayList<>());
        HashMap<Long, Integer> born = new HashMap<>();
        for (int i = 0; i < q; i++) {
            int kind = events[i][0], a = events[i][1], b = events[i][2];
            if (kind == 3) continue;
            long key = Math.min(a, b) * 100000L + Math.max(a, b);
            if (kind == 1) born.put(key, i);
            else cover(m, born.remove(key), i, new int[] {a, b});
        }
        for (Map.Entry<Long, Integer> e : born.entrySet())
            cover(m, e.getValue(), q, new int[] {(int) (e.getKey() / 100000), (int) (e.getKey() % 100000)});
        up = new int[n + 1];
        size = new int[n + 1];
        tag = new long[n + 1];
        seen = new long[n + 1];
        undo = new int[n + 1];
        events_ = events;
        for (int i = 1; i <= n; i++) { up[i] = i; size[i] = 1; }
        solve(1, 0, m);
        return Arrays.copyOfRange(tag, 1, n + 1);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[][] events = new int[q][3];
        for (int[] e : events) for (int k = 0; k < 3; k++) e[k] = in.nextInt();
        StringBuilder sb = new StringBuilder();
        for (long x : receivedTotals(n, events)) sb.append(x).append(' ');
        System.out.println(sb.toString().trim());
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
