import java.io.*;
import java.util.*;

public class Main {
    static final int LOG = 15;
    static int[][] jump;
    static long[][] most;

    static long climbBest;

    static int climb(int x, int steps) {
        for (int k = 0; k < LOG; k++) {
            if ((steps >> k & 1) == 1) {
                climbBest = Math.max(climbBest, most[k][x]);
                x = jump[k][x];
            }
        }
        return x;
    }

    // parent[i], length[i] belong to the line above pole i (i = 2..n). Return one number per plan.
    static long[] longestReach(int n, int[] parent, int[] length, int[] a, int[] b) {
        long[] first = new long[n + 1], second = new long[n + 1], third = new long[n + 1];
        int[] firstChild = new int[n + 1], secondChild = new int[n + 1];
        for (int v = n; v >= 2; v--) {
            int p = parent[v];
            long reach = first[v] + length[v];
            if (reach > first[p]) {  // viz: branch
                third[p] = second[p]; second[p] = first[p]; secondChild[p] = firstChild[p];
                first[p] = reach; firstChild[p] = v;
            } else if (reach > second[p]) {
                third[p] = second[p]; second[p] = reach; secondChild[p] = v;
            } else if (reach > third[p]) {
                third[p] = reach;
            }
        }
        int[] depth = new int[n + 1];
        long[] above = new long[n + 1];
        jump = new int[LOG][n + 1];
        most = new long[LOG][n + 1];
        for (int[] row : jump) Arrays.fill(row, 1);
        for (int v = 2; v <= n; v++) {
            int p = parent[v];
            depth[v] = depth[p] + 1;
            jump[0][v] = p;
            most[0][v] = firstChild[p] == v ? second[p] : first[p];
            above[v] = length[v] + Math.max(above[p], most[0][v]);
        }
        for (int k = 1; k < LOG; k++) {
            for (int v = 1; v <= n; v++) {
                int mid = jump[k - 1][v];
                jump[k][v] = jump[k - 1][mid];
                most[k][v] = Math.max(most[k - 1][v], most[k - 1][mid]);
            }
        }
        long[] answer = new long[a.length];
        for (int i = 0; i < a.length; i++) {
            int x = a[i], y = b[i];
            if (depth[x] < depth[y]) {
                x = b[i];
                y = a[i];
            }
            int u = climb(x, depth[x] - depth[y]), w = y;
            if (u != w) {
                for (int k = LOG - 1; k >= 0; k--) {
                    if (jump[k][u] != jump[k][w]) {
                        u = jump[k][u];
                        w = jump[k][w];
                    }
                }
                u = jump[0][u];
            }
            int top = u;
            climbBest = above[top];
            int usedX = -1, usedY = -1;
            if (x != top) {
                climbBest = Math.max(climbBest, first[x]);
                usedX = climb(x, depth[x] - depth[top] - 1);
            }
            if (y != top) {
                climbBest = Math.max(climbBest, first[y]);
                usedY = climb(y, depth[y] - depth[top] - 1);
            }
            long best = climbBest;
            if (firstChild[top] != usedX && firstChild[top] != usedY) best = Math.max(best, first[top]);
            else if (secondChild[top] != usedX && secondChild[top] != usedY) best = Math.max(best, second[top]);
            else best = Math.max(best, third[top]);
            answer[i] = best;
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] parent = new int[n + 1], length = new int[n + 1], a = new int[q], b = new int[q];
        for (int i = 2; i <= n; i++) parent[i] = in.nextInt();
        for (int i = 2; i <= n; i++) length[i] = in.nextInt();
        for (int i = 0; i < q; i++) {
            a[i] = in.nextInt();
            b[i] = in.nextInt();
        }
        StringBuilder text = new StringBuilder();
        for (long value : longestReach(n, parent, length, a, b)) text.append(value).append('\n');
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
