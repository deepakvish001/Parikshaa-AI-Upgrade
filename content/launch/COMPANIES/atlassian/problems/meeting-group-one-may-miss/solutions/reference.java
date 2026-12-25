import java.io.*;
import java.util.*;

public class Main {
    static int[] par, dep, head;
    static int common(int a, int b) {
        if (a == 0 || b == 0) return a + b;
        while (head[a] != head[b]) {
            if (dep[head[a]] > dep[head[b]]) a = par[head[a]];
            else b = par[head[b]];
        }
        return dep[a] < dep[b] ? a : b;
    }
    // parent[i] is the group around group i, for i = 2..n. Return one group per team.
    static int[] homeGroups(int n, int[] parent, int[][] teams) {
        par = parent;
        dep = new int[n + 1];
        head = new int[n + 1];
        int[] size = new int[n + 1];
        int[] heavy = new int[n + 1];
        for (int i = 2; i <= n; i++) dep[i] = dep[parent[i]] + 1;
        for (int i = 1; i <= n; i++) size[i] = 1;
        for (int i = n; i > 1; i--) {
            int p = parent[i];
            size[p] += size[i];
            if (heavy[p] == 0 || size[i] > size[heavy[p]]) heavy[p] = i;
        }
        for (int i = 1; i <= n; i++) head[i] = (i > 1 && heavy[parent[i]] == i) ? head[parent[i]] : i;
        int[] answers = new int[teams.length];
        for (int t = 0; t < teams.length; t++) {
            int[] team = teams[t];
            int k = team.length;
            int[] after = new int[k + 1];
            for (int i = k - 1; i >= 0; i--) after[i] = common(team[i], after[i + 1]);
            int before = 0, best = 0;
            for (int i = 0; i < k; i++) {
                int group = common(before, after[i + 1]);
                if (best == 0 || dep[group] > dep[best] || (dep[group] == dep[best] && group < best)) {
                    best = group;
                }
                before = common(before, team[i]);  // viz: skip
            }
            answers[t] = best;
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] parent = new int[n + 1];
        for (int i = 2; i <= n; i++) parent[i] = in.nextInt();
        int[][] teams = new int[q][];
        for (int t = 0; t < q; t++) {
            teams[t] = new int[in.nextInt()];
            for (int i = 0; i < teams[t].length; i++) teams[t][i] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int g : homeGroups(n, parent, teams)) out.append(g).append('\n');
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
