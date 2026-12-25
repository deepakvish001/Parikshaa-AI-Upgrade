import java.io.*;
import java.util.*;

public class Main {
    // to[i] is where the trail from clearing i leads (1-based). Return one answer per question {a, b}.
    static int[] firstMeet(int n, int[] to, int[][] queries) {
        int[] indeg = new int[n + 1], order = new int[n + 1], depth = new int[n + 1];
        int[] loop = new int[n + 1], place = new int[n + 1], len = new int[n + 1];
        for (int v = 1; v <= n; v++) indeg[to[v]]++;
        int count = 0;
        for (int v = 1; v <= n; v++)
            if (indeg[v] == 0) order[count++] = v;
        for (int i = 0; i < count; i++) {
            int w = to[order[i]];
            if (--indeg[w] == 0) order[count++] = w;
        }
        for (int v = 1; v <= n; v++) {
            if (indeg[v] > 0 && loop[v] == 0) {
                int u = v, k = 0;
                while (loop[u] == 0) {
                    loop[u] = v;
                    place[u] = k++;
                    u = to[u];
                }
                len[v] = k;
            }
        }
        for (int i = count - 1; i >= 0; i--) {
            int v = order[i];
            depth[v] = depth[to[v]] + 1;
            loop[v] = loop[to[v]];
            place[v] = place[to[v]];
        }
        int[][] up = new int[17][];
        up[0] = to;
        for (int j = 1; j < 17; j++) {
            up[j] = new int[n + 1];
            for (int v = 1; v <= n; v++) up[j][v] = up[j - 1][up[j - 1][v]];
        }
        int[] out = new int[queries.length];
        for (int i = 0; i < queries.length; i++) {
            int a = queries[i][0], b = queries[i][1];
            int meet = -1;
            if (loop[a] == loop[b]) {
                int da = depth[a], db = depth[b];
                int early = db - da;
                if (early >= 0 && early < da && walk(up, a, early) == walk(up, b, 2 * early)) {
                    meet = early;
                } else {
                    int length = len[loop[a]];
                    int start = Math.max(da, (db + 1) / 2);
                    int want = (place[a] - da) - (place[b] - db);
                    meet = start + Math.floorMod(want - start, length);
                }
            }
            out[i] = meet;  // viz: ask
        }
        return out;
    }
    static int walk(int[][] up, int v, int steps) {
        for (int j = 0; steps > 0; j++, steps >>= 1)
            if ((steps & 1) != 0) v = up[j][v];
        return v;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] to = new int[n + 1];
        for (int i = 1; i <= n; i++) to[i] = in.nextInt();
        int[][] queries = new int[q][2];
        for (int i = 0; i < q; i++) {
            queries[i][0] = in.nextInt();
            queries[i][1] = in.nextInt();
        }
        StringBuilder sb = new StringBuilder();
        for (int x : firstMeet(n, to, queries)) sb.append(x).append('\n');
        System.out.print(sb);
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
