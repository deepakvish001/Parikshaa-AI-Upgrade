import java.io.*;
import java.util.*;

public class Main {
    static List<List<int[]>> graph;

    static void add(int u, int v, int room, int cost) {
        graph.get(u).add(new int[] {v, room, cost, graph.get(v).size()});
        graph.get(v).add(new int[] {u, 0, -cost, graph.get(u).size() - 1});
    }
    // Return the smallest price, or -1.
    static int cheapestWire(int R, int C, String[] board, int[][] across, int[][] down) {
        int source = R * C, sink = R * C + 1, V = R * C + 2;
        graph = new ArrayList<>();
        for (int v = 0; v < V; v++) graph.add(new ArrayList<>());
        int dark = 0, light = 0;
        for (int r = 0; r < R; r++)
            for (int c = 0; c < C; c++) {
                if (board[r].charAt(c) == '#') continue;
                int cell = r * C + c;
                if ((r + c) % 2 != 0) {
                    light++;
                    add(cell, sink, 2, 0);
                    continue;
                }
                dark++;
                add(source, cell, 2, 0);
                if (r > 0 && board[r - 1].charAt(c) == '.') add(cell, cell - C, 1, down[r - 1][c]);
                if (r + 1 < R && board[r + 1].charAt(c) == '.') add(cell, cell + C, 1, down[r][c]);
                if (c > 0 && board[r].charAt(c - 1) == '.') add(cell, cell - 1, 1, across[r][c - 1]);
                if (c + 1 < C && board[r].charAt(c + 1) == '.') add(cell, cell + 1, 1, across[r][c]);
            }
        if (dark != light) return -1;
        int[] potential = new int[V];
        int total = 0;
        for (int unit = 0; unit < 2 * dark; unit++) {
            int[] far = new int[V];
            Arrays.fill(far, Integer.MAX_VALUE);
            int[][] back = new int[V][];
            PriorityQueue<int[]> queue = new PriorityQueue<>((x, y) -> Integer.compare(x[0], y[0]));
            far[source] = 0;
            queue.add(new int[] {0, source});
            while (!queue.isEmpty()) {
                int[] top = queue.poll();
                int d = top[0], u = top[1];
                if (d > far[u]) continue;
                for (int[] e : graph.get(u)) {
                    if (e[1] == 0) continue;
                    int now = d + e[2] + potential[u] - potential[e[0]];
                    if (now < far[e[0]]) {
                        far[e[0]] = now;
                        back[e[0]] = e;
                        queue.add(new int[] {now, e[0]});
                    }
                }
            }
            if (far[sink] == Integer.MAX_VALUE) return -1;
            for (int v = 0; v < V; v++)
                if (far[v] != Integer.MAX_VALUE) potential[v] += far[v];
            total += potential[sink];  // viz: push
            for (int v = sink; v != source;) {
                int[] e = back[v];
                e[1]--;
                int[] twin = graph.get(v).get(e[3]);
                twin[1]++;
                v = twin[0];
            }
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int R = in.nextInt(), C = in.nextInt();
        String[] board = new String[R];
        for (int r = 0; r < R; r++) board[r] = in.next();
        int[][] across = new int[R][C - 1];
        int[][] down = new int[R - 1][C];
        for (int[] row : across)
            for (int c = 0; c < row.length; c++) row[c] = in.nextInt();
        for (int[] row : down)
            for (int c = 0; c < row.length; c++) row[c] = in.nextInt();
        System.out.println(cheapestWire(R, C, board, across, down));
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
