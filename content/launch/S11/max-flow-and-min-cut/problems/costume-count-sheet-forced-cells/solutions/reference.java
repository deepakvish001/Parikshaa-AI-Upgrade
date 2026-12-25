import java.io.*;
import java.util.*;

public class Main {
    static int nodes;
    static int[][] res;
    static int[] level, at;

    static int push(int u, int t, int limit) {
        if (u == t) return limit;
        for (; at[u] < nodes; at[u]++) {
            int v = at[u];
            if (res[u][v] > 0 && level[v] == level[u] + 1) {
                int got = push(v, t, Math.min(limit, res[u][v]));
                if (got > 0) {
                    res[u][v] -= got;
                    res[v][u] += got;
                    return got;
                }
            }
        }
        return 0;
    }

    static int flow(int s, int t) {
        int total = 0;
        int[] q = new int[nodes];
        while (true) {
            level = new int[nodes];
            Arrays.fill(level, -1);
            level[s] = 0;
            q[0] = s;
            int size = 1;
            for (int h = 0; h < size; h++)
                for (int v = 0; v < nodes; v++)
                    if (res[q[h]][v] > 0 && level[v] < 0) {
                        level[v] = level[q[h]] + 1;
                        q[size++] = v;
                    }
            if (level[t] < 0) return total;
            at = new int[nodes];
            int got;
            while ((got = push(s, t, 1000000000)) > 0) total += got;
        }
    }

    static boolean loops(int start, int goal) {
        boolean[] seen = new boolean[nodes];
        int[] stack = new int[nodes];
        int size = 1;
        stack[0] = start;
        seen[start] = true;
        while (size > 0) {
            int u = stack[--size];
            for (int v = 1; v < nodes - 1; v++) {
                if (seen[v] || res[u][v] <= 0 || (u == start && v == goal)) continue;
                if (v == goal) return true;
                seen[v] = true;
                stack[size++] = v;
            }
        }
        return false;
    }
    // Return r rows of c numbers (-1 where fillings differ), or an array of length 0 if there is no filling.
    static int[][] fixedCells(int r, int c, int[] rowNeed, int[] colNeed, int[][] cap) {
        nodes = r + c + 2;
        int s = 0, t = nodes - 1;
        res = new int[nodes][nodes];
        int rows = 0, cols = 0;
        for (int i = 0; i < r; i++) {
            res[s][1 + i] = rowNeed[i];
            rows += rowNeed[i];
            for (int j = 0; j < c; j++) res[1 + i][1 + r + j] = cap[i][j];
        }
        for (int j = 0; j < c; j++) {
            res[1 + r + j][t] = colNeed[j];
            cols += colNeed[j];
        }
        if (rows != cols || flow(s, t) != rows) return new int[0][];
        int[][] answer = new int[r][c];
        for (int i = 0; i < r; i++)
            for (int j = 0; j < c; j++) {
                int row = 1 + i, col = 1 + r + j, x = res[col][row];
                boolean differs = (x < cap[i][j] && loops(col, row)) || (x > 0 && loops(row, col));  // viz: cell
                answer[i][j] = differs ? -1 : x;
            }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int r = in.nextInt(), c = in.nextInt();
        int[] rn = new int[r], cn = new int[c];
        for (int i = 0; i < r; i++) rn[i] = in.nextInt();
        for (int j = 0; j < c; j++) cn[j] = in.nextInt();
        int[][] cap = new int[r][c];
        for (int i = 0; i < r; i++)
            for (int j = 0; j < c; j++) cap[i][j] = in.nextInt();
        int[][] answer = fixedCells(r, c, rn, cn, cap);
        StringBuilder out = new StringBuilder();
        if (answer.length == 0) out.append("NO\n");
        for (int[] row : answer)
            for (int j = 0; j < c; j++) out.append(row[j]).append(j + 1 < c ? ' ' : '\n');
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
