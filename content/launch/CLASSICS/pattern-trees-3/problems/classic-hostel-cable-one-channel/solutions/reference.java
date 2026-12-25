import java.io.*;
import java.util.*;

public class Main {
    // cables[i] is {a, b, c}, queries[i] is {u, v}. Return one answer a query.
    static int[] fewestChanges(int n, int[][] cables, int[][] queries) {
        List<List<int[]>> near = new ArrayList<>();
        for (int i = 0; i <= n; i++) near.add(new ArrayList<>());
        for (int[] e : cables) {
            near.get(e[0]).add(new int[] {e[1], e[2]});
            near.get(e[1]).add(new int[] {e[0], e[2]});
        }
        int levels = 1;
        while ((1 << levels) <= n) levels++;
        int[][] table = new int[levels][n + 1];
        Arrays.fill(table[0], 1);
        int[] depth = new int[n + 1];
        int[] order = new int[n];
        int[][] count = new int[n + 1][41];
        order[0] = 1;
        int size = 1;
        for (int i = 0; i < size; i++) {
            int room = order[i];
            for (int[] e : near.get(room)) {
                int other = e[0];
                if (other == table[0][room]) continue;
                table[0][other] = room;
                depth[other] = depth[room] + 1;
                System.arraycopy(count[room], 0, count[other], 0, 41);
                count[other][e[1]]++;
                order[size++] = other;
            }
        }
        for (int j = 1; j < levels; j++) {
            for (int v = 0; v <= n; v++) table[j][v] = table[j - 1][table[j - 1][v]];
        }
        int[] answers = new int[queries.length];
        for (int i = 0; i < queries.length; i++) {
            int u = queries[i][0];
            int v = queries[i][1];
            int top = meet(table, depth, u, v);
            int length = depth[u] + depth[v] - 2 * depth[top];  // viz: meet
            int best = 0;
            for (int c = 1; c <= 40; c++) {
                best = Math.max(best, count[u][c] + count[v][c] - 2 * count[top][c]);
            }
            answers[i] = length - best;  // viz: keep
        }
        return answers;
    }

    static int meet(int[][] table, int[] depth, int x, int y) {
        if (depth[x] < depth[y]) {
            int t = x;
            x = y;
            y = t;
        }
        int gap = depth[x] - depth[y];
        for (int j = 0; j < table.length; j++) {
            if (((gap >> j) & 1) == 1) x = table[j][x];
        }
        if (x == y) return x;
        for (int j = table.length - 1; j >= 0; j--) {
            if (table[j][x] != table[j][y]) {
                x = table[j][x];
                y = table[j][y];
            }
        }
        return table[0][x];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int q = in.nextInt();
        int[][] cables = new int[n - 1][3];
        for (int[] e : cables) {
            e[0] = in.nextInt();
            e[1] = in.nextInt();
            e[2] = in.nextInt();
        }
        int[][] queries = new int[q][2];
        for (int[] p : queries) {
            p[0] = in.nextInt();
            p[1] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int x : fewestChanges(n, cables, queries)) out.append(x).append('\n');
        System.out.print(out);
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
