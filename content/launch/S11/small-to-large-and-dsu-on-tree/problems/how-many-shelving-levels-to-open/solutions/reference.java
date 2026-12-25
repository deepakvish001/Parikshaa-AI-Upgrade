import java.io.*;
import java.util.*;

public class Main {
    // parent and value are 1-indexed; parent[1] is 0. Return {total, levels} for rooms 1..n.
    static long[][] openLevels(int n, int[] parent, int[] value) {
        int[] height = new int[n + 1], tall = new int[n + 1], head = new int[n + 1], nxt = new int[n + 1], base = new int[n + 1];
        Arrays.fill(height, 1);
        for (int v = n; v > 1; v--) {
            int p = parent[v];
            nxt[v] = head[p];
            head[p] = v;
            if (height[v] + 1 > height[p]) { height[p] = height[v] + 1; tall[p] = v; }
        }
        int used = 0;
        for (int v = 1; v <= n; v++) {
            if (v > 1 && tall[parent[v]] == v) base[v] = base[parent[v]];
            else { base[v] = used; used += height[v]; }
        }
        long[] total = new long[n], best = new long[n];
        int[] levels = new int[n];
        long[][] answer = new long[n][2];
        for (int v = n; v >= 1; v--) {
            int start = base[v], top = start + height[v] - 1, changed = 0;
            for (int c = head[v]; c != 0; c = nxt[c]) {
                if (c == tall[v]) continue;
                int h = height[c], other = base[c] + h - 1;
                for (int t = 0; t < h; t++) total[top - 1 - t] += total[other - t];
                changed = Math.max(changed, h);
            }
            for (int i = top - changed; i < top; i++) {
                if (i > start && best[i - 1] > 0) {
                    best[i] = total[i] + best[i - 1];  // viz: fix
                    levels[i] = levels[i - 1] + 1;
                } else {
                    best[i] = total[i];
                    levels[i] = 1;
                }
            }
            total[top] = value[v];
            long deeper = top > start ? best[top - 1] : 0;
            best[top] = value[v] + Math.max(deeper, 0L);
            levels[top] = deeper > 0 ? levels[top - 1] + 1 : 1;
            answer[v - 1][0] = best[top];
            answer[v - 1][1] = levels[top];  // viz: open
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] parent = new int[n + 1], value = new int[n + 1];
        for (int i = 2; i <= n; i++) parent[i] = in.nextInt();
        for (int i = 1; i <= n; i++) value[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (long[] line : openLevels(n, parent, value)) out.append(line[0]).append(' ').append(line[1]).append('\n');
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
