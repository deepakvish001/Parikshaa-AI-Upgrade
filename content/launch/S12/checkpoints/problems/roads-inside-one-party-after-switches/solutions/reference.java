import java.io.*;
import java.util.*;

public class Main {
    // party[0] is unused. Return the number of friendly roads after change i = (who[i], to[i]).
    static int[] friendlyRoads(int[] party, int[] a, int[] b, int[] who, int[] to) {
        int n = party.length - 1, m = a.length;
        int[] degree = new int[n + 1];
        for (int i = 0; i < m; i++) {
            degree[a[i]]++;
            degree[b[i]]++;
        }
        int[][] near = new int[n + 1][];
        for (int v = 0; v <= n; v++) near[v] = new int[degree[v]];
        int[] fill = new int[n + 1];
        for (int i = 0; i < m; i++) {
            near[a[i]][fill[a[i]]++] = b[i];
            near[b[i]][fill[b[i]]++] = a[i];
        }
        int limit = (int) Math.sqrt(m);
        int[][] table = new int[n + 1][];
        List<List<Integer>> bigs = new ArrayList<>();
        for (int v = 0; v <= n; v++) bigs.add(new ArrayList<>());
        for (int v = 1; v <= n; v++)
            if (degree[v] > limit) {
                table[v] = new int[51];
                for (int u : near[v]) {
                    table[v][party[u]]++;
                    bigs.get(u).add(v);
                }
            }
        int same = 0;
        for (int i = 0; i < m; i++)
            if (party[a[i]] == party[b[i]]) same++;
        int[] out = new int[who.length];
        for (int i = 0; i < who.length; i++) {
            int v = who[i], p = to[i], old = party[v], gain = 0;
            if (table[v] != null) {
                gain = table[v][p] - table[v][old];
            } else {
                for (int u : near[v]) gain += (party[u] == p ? 1 : 0) - (party[u] == old ? 1 : 0);
            }
            same += gain;  // viz: change
            party[v] = p;
            for (int u : bigs.get(v)) {
                table[u][old]--;
                table[u][p]++;  // viz: tell
            }
            out[i] = same;
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), q = in.nextInt();
        int[] party = new int[n + 1];
        for (int i = 1; i <= n; i++) party[i] = in.nextInt();
        int[] a = new int[m], b = new int[m], who = new int[q], to = new int[q];
        for (int i = 0; i < m; i++) {
            a[i] = in.nextInt();
            b[i] = in.nextInt();
        }
        for (int i = 0; i < q; i++) {
            who[i] = in.nextInt();
            to[i] = in.nextInt();
        }
        StringBuilder text = new StringBuilder();
        for (int x : friendlyRoads(party, a, b, who, to)) text.append(x).append('\n');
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
