import java.io.*;
import java.util.*;

public class Main {
    static int[] left, right, rank, key;

    static int merge(int a, int b) {
        if (a == 0) return b;
        if (b == 0) return a;
        if (key[b] < key[a]) { int t = a; a = b; b = t; }
        right[a] = merge(right[a], b);
        if (rank[left[a]] < rank[right[a]]) { int t = left[a]; left[a] = right[a]; right[a] = t; }
        rank[a] = rank[right[a]] + 1;
        return a;
    }

    // parent[v] for v = 2..n, cap[v] for v = 1..n; start, stop, size have m entries.
    static long mostCamels(int n, int[] parent, int[] cap, int m, int[] start, int[] stop, int[] size) {
        int[] depth = new int[n + 1];
        for (int v = 2; v <= n; v++) depth[v] = depth[parent[v]] + 1;
        left = new int[m + 1];
        right = new int[m + 1];
        rank = new int[m + 1];
        key = new int[m + 1];
        rank[0] = -1;
        int[] root = new int[n + 1];
        long[] total = new long[n + 1];
        long[] ended = new long[n + 1];
        int[] alive = new int[m + 1];
        for (int i = 1; i <= m; i++) {
            key[i] = depth[stop[i - 1]];
            alive[i] = size[i - 1];
            root[start[i - 1]] = merge(root[start[i - 1]], i);
            total[start[i - 1]] += alive[i];
            ended[stop[i - 1]] += alive[i];
        }
        long answer = 0;
        for (int v = n; v >= 1; v--) {
            long over = total[v] - cap[v];  // viz: visit
            while (over > 0) {
                int i = root[v];
                long home = Math.min(over, alive[i]);
                alive[i] -= (int) home;
                ended[stop[i - 1]] -= home;
                over -= home;
                if (alive[i] == 0) root[v] = merge(left[i], right[i]);
            }
            if (v == 1) break;
            total[parent[v]] += Math.min(total[v], cap[v]) - ended[v];
            root[parent[v]] = merge(root[parent[v]], root[v]);
        }
        for (int i = 1; i <= m; i++) answer += alive[i];
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] parent = new int[n + 1], cap = new int[n + 1];
        for (int v = 2; v <= n; v++) parent[v] = in.nextInt();
        for (int v = 1; v <= n; v++) cap[v] = in.nextInt();
        int[] start = new int[m], stop = new int[m], size = new int[m];
        for (int i = 0; i < m; i++) {
            start[i] = in.nextInt();
            stop[i] = in.nextInt();
            size[i] = in.nextInt();
        }
        System.out.println(mostCamels(n, parent, cap, m, start, stop, size));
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
