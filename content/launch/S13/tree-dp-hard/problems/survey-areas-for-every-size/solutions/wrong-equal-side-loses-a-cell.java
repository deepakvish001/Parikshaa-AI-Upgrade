import java.io.*;
import java.util.*;

public class Main {
    // up[i] for i = 2..n. Return the n pairs {paid teams, size of the mouth area}.
    static int[][] surveyAreas(int n, int[] up) {
        int[] size = new int[n + 1], big = new int[n + 1], child = new int[n + 1], beside = new int[n + 1];
        Arrays.fill(size, 1);
        size[0] = 0;
        for (int v = n; v > 1; v--) {
            int p = up[v];
            size[p] += size[v];
            beside[v] = child[p];
            child[p] = v;
            if (size[v] > size[big[p]]) big[p] = v;
        }
        int[][] off = new int[n + 1][], teams = new int[n + 1][];
        int[] chain = new int[n];
        for (int top = n; top >= 1; top--) {
            if (top > 1 && big[up[top]] == top) continue;
            int length = 0;
            for (int v = top; v != 0; v = big[v]) chain[length++] = v;
            int m = size[top], grown = 0;
            // For K up to grown, the carried number is grown + low[K].
            // due[t]: the first K to look at when grown reaches t, link[K]: the next one.
            int[] low = new int[m + 1], paid = new int[m + 1], due = new int[m + 1], link = new int[m + 1];
            for (int i = length - 1; i >= 0; i--) {
                int v = chain[i], old = grown;
                grown = size[v];
                for (int u = child[v]; u != 0; u = beside[u]) {
                    if (u == big[v]) continue;
                    int[] x = off[u], y = teams[u];
                    for (int k = 1; k <= Math.min(size[u], old - 1); k++) {
                        low[k] += x[k];
                        paid[k] += y[k];
                    }
                    off[u] = null;
                    teams[u] = null;
                }
                for (int t = old + 1; t <= grown && v > 1; t++) {
                    link[t] = due[t];  // t itself closes now for the first time
                    for (int k = t, after; k != 0; k = after) {
                        after = link[k];
                        int at = k == t ? 0 : k - low[k];
                        if (at <= grown) {
                            paid[k]++;
                            low[k] = -grown;
                            at = grown + k;
                        }
                        if (at <= m) {
                            link[k] = due[at];
                            due[at] = k;
                        }
                    }
                }
                teams[v] = paid;  // viz: done
            }
            off[top] = low;
        }
        int[][] answer = new int[n][];
        for (int k = 1; k <= n; k++) answer[k - 1] = new int[] {teams[1][k], off[1][k] + n};
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] up = new int[n + 1];
        for (int i = 2; i <= n; i++) up[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int[] pair : surveyAreas(n, up)) out.append(pair[0]).append(' ').append(pair[1]).append('\n');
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
