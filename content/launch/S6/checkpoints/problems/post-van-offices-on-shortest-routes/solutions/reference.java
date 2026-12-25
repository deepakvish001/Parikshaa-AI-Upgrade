import java.io.*;
import java.util.*;

public class Main {
    static int[] search(int source, List<List<Integer>> graph) {
        int[] dist = new int[graph.size()];
        Arrays.fill(dist, -1);
        int[] order = new int[graph.size()];
        int len = 0;
        order[len++] = source;
        dist[source] = 0;
        for (int h = 0; h < len; h++) {
            int u = order[h];
            for (int v : graph.get(u))
                if (dist[v] < 0) {
                    dist[v] = dist[u] + 1;
                    order[len++] = v;
                }
        }
        return dist;
    }

    // roads[i] = {a, b}. Return {length, possible, certain}.
    static int[] routeOffices(int n, int[][] roads) {
        List<List<Integer>> graph = new ArrayList<>();
        for (int i = 0; i <= n; i++) graph.add(new ArrayList<>());
        for (int[] r : roads) {
            graph.get(r[0]).add(r[1]);
            graph.get(r[1]).add(r[0]);
        }
        int[] start = search(1, graph), stop = search(n, graph);
        int length = start[n];
        if (length < 0) return new int[] {-1, 0, 0};
        int[] layer = new int[length + 1];
        for (int v = 1; v <= n; v++)
            if (start[v] >= 0 && start[v] + stop[v] == length) layer[start[v]]++;  // viz: keep
        int possible = 0, certain = 0;
        for (int c : layer) {
            possible += c;
            if (c == 1) certain++;
        }
        return new int[] {length, possible, certain};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[][] roads = new int[m][2];
        for (int[] r : roads) {
            r[0] = in.nextInt();
            r[1] = in.nextInt();
        }
        int[] a = routeOffices(n, roads);
        System.out.println(a[0] + " " + a[1] + " " + a[2]);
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
