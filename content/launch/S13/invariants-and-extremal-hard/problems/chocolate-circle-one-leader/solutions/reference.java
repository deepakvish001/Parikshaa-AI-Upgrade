import java.io.*;
import java.util.*;

public class Main {
    // edges: {u, v, w}. Return the kids of the circle in order, the leader first.
    static List<Integer> circleWithLeader(int n, int k, int[][] edges) {
        List<List<int[]>> near = new ArrayList<>();
        for (int i = 0; i <= n; i++) near.add(new ArrayList<>());
        for (int[] e : edges) {
            near.get(e[0]).add(new int[] {e[1], e[2]});
            near.get(e[1]).add(new int[] {e[0], e[2]});
        }
        int[] depth = new int[n + 1], parent = new int[n + 1], total = new int[n + 1];
        int[] pos = new int[n + 1], path = new int[n + 1];
        Arrays.fill(depth, -1);
        for (int root = 1; root <= n; root++) {
            if (depth[root] >= 0) continue;
            depth[root] = 0;
            int held = 0;
            path[held++] = root;
            while (held > 0) {
                int v = path[held - 1];
                if (pos[v] < near.get(v).size()) {
                    int[] pair = near.get(v).get(pos[v]++);
                    int u = pair[0], w = pair[1];
                    if (depth[u] < 0) {
                        depth[u] = depth[v] + 1;
                        parent[u] = v;
                        total[u] = (total[v] + w) % k;  // viz: walk
                        path[held++] = u;
                    }
                } else {
                    held--;
                }
            }
        }
        int[] who = new int[k], mark = new int[k];
        List<Integer> circle = new ArrayList<>();
        for (int v = 1; v <= n; v++) {
            for (int[] pair : near.get(v)) {
                int u = pair[0], r = total[u];
                if (depth[u] > depth[v]) continue;
                if (mark[r] == v) {
                    int a = who[r], b = u;
                    if (depth[a] < depth[b]) {
                        a = u;
                        b = who[r];
                    }
                    circle.add(v);
                    for (; a != b; a = parent[a]) circle.add(a);
                    circle.add(b);
                    return circle;
                }
                mark[r] = v;
                who[r] = u;
            }
        }
        return circle;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), k = in.nextInt();
        int[][] edges = new int[m][3];
        for (int[] e : edges) {
            for (int i = 0; i < 3; i++) e[i] = in.nextInt();
        }
        List<Integer> circle = circleWithLeader(n, k, edges);
        StringBuilder out = new StringBuilder();
        out.append(circle.size()).append('\n');
        for (int x : circle) out.append(x).append(' ');
        System.out.println(out);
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
