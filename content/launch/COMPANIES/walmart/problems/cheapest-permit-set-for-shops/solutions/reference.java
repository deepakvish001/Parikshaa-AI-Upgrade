import java.io.*;
import java.util.*;

public class Main {
    // roads[j] = {u, v, mask}. Return the smallest fee, or -1.
    static int minPermitFee(int n, int need, int[] shops, int[][] roads) {
        int m = roads.length;
        int[] head = new int[n + 1], next = new int[2 * m], to = new int[2 * m], cost = new int[2 * m];
        java.util.Arrays.fill(head, -1);
        int e = 0;
        for (int[] r : roads) {
            for (int side = 0; side < 2; side++) {
                int a = r[side], b = r[1 - side];
                to[e] = b;
                cost[e] = r[2];
                next[e] = head[a];
                head[a] = e++;
            }
        }
        int have = (1 << 20) - 1;
        if (!enough(have, n, need, shops, head, next, to, cost)) return -1;
        for (int bit = 19; bit >= 0; bit--) {
            int smaller = have & ~(1 << bit);
            boolean ok = enough(smaller, n, need, shops, head, next, to, cost);  // viz: try
            if (ok) {
                have = smaller;  // viz: drop
            }
        }
        return have;
    }

    static boolean enough(int have, int n, int need, int[] shops, int[] head, int[] next, int[] to, int[] cost) {
        boolean[] seen = new boolean[n + 1];
        int[] todo = new int[n + 1];
        int top = 0;
        todo[top++] = 1;
        seen[1] = true;
        while (top > 0) {
            int x = todo[--top];
            for (int i = head[x]; i >= 0; i = next[i]) {
                if (!seen[to[i]] && (cost[i] & have) == cost[i]) {
                    seen[to[i]] = true;
                    todo[top++] = to[i];
                }
            }
        }
        int got = 0;
        for (int c : shops) if (seen[c]) got++;
        return got >= need;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), s = in.nextInt(), need = in.nextInt();
        int[] shops = new int[s];
        for (int i = 0; i < s; i++) shops[i] = in.nextInt();
        int[][] roads = new int[m][3];
        for (int i = 0; i < m; i++)
            for (int j = 0; j < 3; j++) roads[i][j] = in.nextInt();
        System.out.println(minPermitFee(n, need, shops, roads));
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
