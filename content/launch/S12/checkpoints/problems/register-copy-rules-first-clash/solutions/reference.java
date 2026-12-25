import java.io.*;
import java.util.*;

public class Main {
    static int[][] parent, weight;
    static long[][] gap;
    static long total;

    static int root(int k, int x) {
        int[] up = parent[k];
        long[] off = gap[k];
        total = 0;
        while (up[x] != x) {
            int p = up[x];
            if (up[p] != p) {
                off[x] += off[p];
                up[x] = up[p];
            }
            total += off[x];
            x = up[x];
        }
        return x;
    }

    // rules holds {a, b, len, d} with pages counted from 1. Return {t, f}.
    static int[] firstClash(int n, int[][] rules) {
        int levels = 1;
        while ((1 << levels) <= n) levels++;
        parent = new int[levels][n];
        weight = new int[levels][n];
        gap = new long[levels][n];
        for (int k = 0; k < levels; k++)
            for (int i = 0; i < n; i++) {
                parent[k][i] = i;
                weight[k][i] = 1;
            }
        int free = n;
        int[] levelOf = new int[100], xs = new int[100], ys = new int[100];
        for (int number = 0; number < rules.length; number++) {
            int a = rules[number][0] - 1, b = rules[number][1] - 1, len = rules[number][2];
            long d = rules[number][3];
            int before = free, k = 0;
            while ((2 << k) <= len) k++;
            int tail = len - (1 << k);
            int top = 0;
            levelOf[top] = k;
            xs[top] = a;
            ys[top++] = b;
            levelOf[top] = k;
            xs[top] = a + tail;
            ys[top++] = b + tail;
            while (top > 0) {
                top--;
                int level = levelOf[top], x = xs[top], y = ys[top];
                int rx = root(level, x);
                long px = total;
                int ry = root(level, y);
                long need = d + px - total;
                if (rx == ry) {
                    if (need != 0) return new int[] {number + 1, before};  // viz: clash
                    continue;
                }
                if (weight[level][rx] < weight[level][ry]) {
                    int s = rx;
                    rx = ry;
                    ry = s;
                    need = -need;
                }
                parent[level][ry] = rx;
                gap[level][ry] = need;
                weight[level][rx] += weight[level][ry];
                if (level == 0) {
                    free--;  // viz: join
                } else {
                    int half = 1 << (level - 1);
                    levelOf[top] = level - 1;
                    xs[top] = x;
                    ys[top++] = y;
                    levelOf[top] = level - 1;
                    xs[top] = x + half;
                    ys[top++] = y + half;
                }
            }
        }
        return new int[] {0, free};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[][] rules = new int[q][4];
        for (int i = 0; i < q; i++)
            for (int j = 0; j < 4; j++) rules[i][j] = in.nextInt();
        int[] answer = firstClash(n, rules);
        System.out.println(answer[0] + " " + answer[1]);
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
