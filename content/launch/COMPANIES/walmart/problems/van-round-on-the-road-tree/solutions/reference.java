import java.io.*;
import java.util.*;

public class Main {
    static int[] up, head, order;
    static long[] depth;

    static long apart(int a, int b) {
        long total = depth[a] + depth[b];
        while (head[a] != head[b]) {
            if (order[head[a]] > order[head[b]]) a = up[head[a]];
            else b = up[head[b]];
        }
        return total - 2 * Math.min(depth[a], depth[b]);
    }
    // parent[i], length[i] describe the road of village i (i >= 2). Day j starts at start[j] and visits stops[j].
    static long[] deliveryRoutes(int n, int[] parent, int[] length, int[] start, int[][] stops) {
        int[] size = new int[n + 1], heavy = new int[n + 1], freeAt = new int[n + 1];
        Arrays.fill(size, 1);
        Arrays.fill(freeAt, 1);
        for (int v = n; v >= 2; v--) {
            int p = parent[v];
            size[p] += size[v];
            if (heavy[p] == 0 || size[v] > size[heavy[p]]) heavy[p] = v;
        }
        up = parent;
        head = new int[n + 1];
        order = new int[n + 1];
        depth = new long[n + 1];
        head[1] = 1;
        for (int v = 2; v <= n; v++) {
            int p = parent[v];
            depth[v] = depth[p] + length[v];
            head[v] = heavy[p] == v ? head[p] : v;
            order[v] = freeAt[p];
            freeAt[p] += size[v];
            freeAt[v] = order[v] + 1;
        }
        long[] out = new long[start.length];
        for (int j = 0; j < start.length; j++) {
            int s = start[j];
            long[] keys = new long[stops[j].length + 1];
            for (int i = 0; i < stops[j].length; i++) keys[i] = (long) order[stops[j][i]] * 100000 + stops[j][i];
            keys[stops[j].length] = (long) order[s] * 100000 + s;
            Arrays.sort(keys);
            long roundTrip = 0;
            for (int i = 0; i < keys.length; i++) {
                int before = (int) (keys[i == 0 ? keys.length - 1 : i - 1] % 100000);
                roundTrip += apart(before, (int) (keys[i] % 100000));  // viz: leg
            }
            long farthest = 0;
            for (int x : stops[j]) farthest = Math.max(farthest, apart(s, x));
            out[j] = roundTrip - farthest;  // viz: day
        }
        return out;
    }
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int q = in.nextInt();
        int[] parent = new int[n + 1], length = new int[n + 1], start = new int[q];
        for (int i = 2; i <= n; i++) parent[i] = in.nextInt();
        for (int i = 2; i <= n; i++) length[i] = in.nextInt();
        int[][] stops = new int[q][];
        for (int j = 0; j < q; j++) {
            start[j] = in.nextInt();
            stops[j] = new int[in.nextInt()];
            for (int i = 0; i < stops[j].length; i++) stops[j][i] = in.nextInt();
        }
        StringBuilder text = new StringBuilder();
        for (long x : deliveryRoutes(n, parent, length, start, stops)) text.append(x).append('\n');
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
