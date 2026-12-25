import java.io.*;
import java.util.*;

public class Main {
    static long goodPairs(ArrayList<long[]> points) {
        int m = points.size();
        if (m < 2) return 0;
        long[][] byD = points.toArray(new long[0][]), byA = byD.clone();
        Arrays.sort(byD, (p, q) -> Long.compare(p[0], q[0]));
        Arrays.sort(byA, (p, q) -> Long.compare(p[1], q[1]));
        long[] keys = new long[m];
        for (int i = 0; i < m; i++) keys[i] = byA[i][1];
        int[] tree = new int[m + 1];
        long total = 0;
        int at = 0;
        for (long[] point : byA) {
            for (; at < m && byD[at][0] <= point[1]; at++)
                for (int i = lower(keys, byD[at][1]) + 1; i <= m; i += i & -i) tree[i]++;
            int below = 0;
            for (int i = lower(keys, point[0]); i > 0; i -= i & -i) below += tree[i];
            total += at - below;
        }
        for (long[] p : byD)
            if (p[0] <= p[1]) total--;
        return total / 2;
    }

    static int lower(long[] keys, long x) {
        int lo = 0, hi = keys.length;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (keys[mid] < x) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }

    // r[0] is harbour 1. channels holds {u, v, len}. Return the number of pairs.
    static long talkingPairs(int n, long[] r, int[][] channels) {
        ArrayList<ArrayList<int[]>> near = new ArrayList<>();
        for (int i = 0; i <= n; i++) near.add(new ArrayList<>());
        for (int[] c : channels) {
            near.get(c[0]).add(new int[] {c[1], c[2]});
            near.get(c[1]).add(new int[] {c[0], c[2]});
        }
        boolean[] used = new boolean[n + 1];
        int[] size = new int[n + 1], order = new int[n], from = new int[n + 1];
        ArrayDeque<Integer> todo = new ArrayDeque<>();
        todo.push(1);
        long total = 0;
        while (!todo.isEmpty()) {
            int root = todo.pop(), count = 1;
            order[0] = root;
            from[root] = 0;
            for (int k = 0; k < count; k++) {
                int x = order[k];
                size[x] = 0;
                for (int[] e : near.get(x))
                    if (e[0] != from[x] && !used[e[0]]) { from[e[0]] = x; order[count++] = e[0]; }
            }
            int centre = 0;
            for (int k = count - 1; k >= 0; k--) {
                int x = order[k];
                size[x]++;
                if (from[x] != 0) size[from[x]] += size[x];
                if (centre == 0 && 2 * size[x] >= count) centre = x;
            }
            used[centre] = true;
            ArrayList<long[]> everyone = new ArrayList<>();
            everyone.add(new long[] {0, r[centre - 1]});
            long inside = 0;
            for (int[] e : near.get(centre)) {
                if (used[e[0]]) continue;
                ArrayList<long[]> branch = new ArrayList<>();
                ArrayDeque<long[]> stack = new ArrayDeque<>();
                stack.push(new long[] {e[0], centre, e[1]});
                while (!stack.isEmpty()) {
                    long[] top = stack.pop();
                    int x = (int) top[0];
                    long d = top[2];
                    if (r[x - 1] >= d) branch.add(new long[] {d, r[x - 1] - d});
                    for (int[] f : near.get(x))
                        if (f[0] != top[1] && !used[f[0]]) stack.push(new long[] {f[0], x, d + f[1]});
                }
                inside += goodPairs(branch);  // viz: branch
                everyone.addAll(branch);
                todo.push(e[0]);
            }
            total += goodPairs(everyone) - inside;  // viz: centre
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] r = new long[n];
        for (int i = 0; i < n; i++) r[i] = in.nextLong();
        int[][] channels = new int[n - 1][3];
        for (int[] c : channels) { c[0] = in.nextInt(); c[1] = in.nextInt(); c[2] = in.nextInt(); }
        System.out.println(talkingPairs(n, r, channels));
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
