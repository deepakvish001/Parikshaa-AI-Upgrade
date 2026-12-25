import java.io.*;
import java.util.*;

public class Main {
    // paths[i] is {u, v, p}. Return the highest chance from s to t, from 0 to 1.
    static double bestChance(int n, int[][] paths, int s, int t) {
        List<List<int[]>> near = new ArrayList<>();
        for (int i = 0; i <= n; i++) near.add(new ArrayList<>());
        for (int[] path : paths) {
            near.get(path[0]).add(new int[] {path[1], path[2]});
            near.get(path[1]).add(new int[] {path[0], path[2]});
        }
        double[] best = new double[n + 1];
        best[s] = 1.0;
        PriorityQueue<double[]> heap = new PriorityQueue<>((a, b) -> Double.compare(b[0], a[0]));
        heap.add(new double[] {1.0, s});
        while (!heap.isEmpty()) {
            double[] top = heap.poll();
            double chance = top[0];
            int u = (int) top[1];
            if (chance < best[u]) continue;
            if (u == t) {
                return chance;  // viz: done
            }
            for (int[] edge : near.get(u)) {
                int v = edge[0];
                double c = chance * (edge[1] / 100.0);
                if (c > best[v]) {
                    best[v] = c;  // viz: better
                    heap.add(new double[] {c, v});
                }
            }
        }
        return 0.0;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), s = in.nextInt(), t = in.nextInt();
        int[][] paths = new int[m][3];
        for (int i = 0; i < m; i++)
            for (int j = 0; j < 3; j++) paths[i][j] = in.nextInt();
        System.out.printf("%.9f%n", bestChance(n, paths, s, t));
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
