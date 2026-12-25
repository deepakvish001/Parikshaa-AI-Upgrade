import java.io.*;
import java.util.*;

public class Main {
    // Arrow i goes from a[i] to b[i]. Return {first wins, second wins, draws}.
    static long[] countStarts(int n, int m, int[] a, int[] b) {
        int[][] outOf = group(n, a, b), into = group(n, b, a);
        int[] value = new int[n + 1], unsure = new int[n + 1], ready = new int[n];
        Arrays.fill(value, -1);
        for (int v = 1; v <= n; v++) {
            unsure[v] = outOf[v].length;
            ready[v - 1] = v;
        }
        int level = 0, readyCount = n;
        int[] found = new int[n];
        while (readyCount > 0) {
            boolean[] isReady = new boolean[n + 1], canReturn = new boolean[n + 1];
            int[] left = unsure.clone();
            int foundCount = 0;
            for (int i = 0; i < readyCount; i++) {
                isReady[ready[i]] = true;
                if (left[ready[i]] == 0) found[foundCount++] = ready[i];
            }
            for (int i = 0; i < foundCount; i++) {
                int v = found[i];
                value[v] = level;  // viz: give
                for (int u : into[v]) {
                    if (value[u] >= 0 || canReturn[u]) continue;
                    canReturn[u] = true;
                    for (int w : into[u])
                        if (--left[w] == 0 && isReady[w] && !canReturn[w] && value[w] < 0) found[foundCount++] = w;
                }
            }
            for (int i = 0; i < foundCount; i++)
                for (int u : into[found[i]]) unsure[u]--;
            int kept = 0;
            for (int i = 0; i < readyCount; i++)
                if (canReturn[ready[i]]) ready[kept++] = ready[i];
            readyCount = kept;
            level++;
        }
        long[] many = new long[level + 1];
        int[] usedBy = new int[level + 1];
        long calm = 0, first = 0, second = 0;
        for (int v = 1; v <= n; v++) {
            if (value[v] >= 0) {
                many[value[v]]++;
                calm++;
            }
        }
        for (long x : many) second += x * x;
        second = many[0] * many[0];
        first = calm * calm - second;
        for (int v = 1; v <= n; v++) {
            if (value[v] >= 0) continue;
            for (int u : outOf[v]) {
                int g = value[u];
                if (g >= 0 && usedBy[g] != v) {
                    usedBy[g] = v;
                    first += 2 * many[g];
                }
            }
        }
        return new long[] {first, second, (long) n * n - first - second};
    }

    // the spots to[i], grouped by from[i]
    static int[][] group(int n, int[] from, int[] to) {
        int[] size = new int[n + 1];
        for (int x : from) size[x]++;
        int[][] list = new int[n + 1][];
        for (int v = 0; v <= n; v++) list[v] = new int[size[v]];
        for (int i = 0; i < from.length; i++) list[from[i]][--size[from[i]]] = to[i];
        return list;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] a = new int[m], b = new int[m];
        for (int i = 0; i < m; i++) {
            a[i] = in.nextInt();
            b[i] = in.nextInt();
        }
        long[] answer = countStarts(n, m, a, b);
        System.out.println(answer[0] + " " + answer[1] + " " + answer[2]);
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
