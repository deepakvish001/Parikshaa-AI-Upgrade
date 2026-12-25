import java.io.*;
import java.util.*;

public class Main {
    static int[] up, jump, depth;

    // lowest common ancestor with one long jump a station
    static int meet(int a, int b) {
        if (depth[a] < depth[b]) {
            int t = a;
            a = b;
            b = t;
        }
        while (depth[a] > depth[b]) a = depth[jump[a]] >= depth[b] ? jump[a] : up[a];
        while (a != b) {
            boolean far = jump[a] != jump[b];
            a = far ? jump[a] : up[a];
            b = far ? jump[b] : up[b];
        }
        return a;
    }

    // track i goes from u[i] to v[i]; crew i fails when r[i] of teams[i] are stuck. Return the counts.
    static int[] riskyStations(int n, int[] u, int[] v, int[] r, int[][] teams) {
        int m = u.length;
        int[] start = new int[n + 2], waiting = new int[n + 1], near = new int[m];
        for (int i = 0; i < m; i++) {
            start[u[i]]++;
            waiting[v[i]]++;
        }
        for (int a = 1; a <= n + 1; a++) start[a] += start[a - 1];
        for (int i = 0; i < m; i++) near[--start[u[i]]] = v[i];
        up = new int[n + 1];
        jump = new int[n + 1];
        depth = new int[n + 1];
        Arrays.fill(jump, 1);
        up[1] = 1;
        // up[a]: the last station that all the routes to a pass, folded over the tracks into a
        int[] order = new int[n];
        int seen = 1;
        order[0] = 1;
        for (int i = 0; i < seen; i++) {
            int a = order[i];
            if (a != 1) {
                int p = up[a], j = jump[p];
                jump[a] = depth[p] - depth[j] == depth[j] - depth[jump[j]] ? jump[j] : p;
                depth[a] = depth[p] + 1;  // viz: hang
            }
            for (int j = start[a]; j < start[a + 1]; j++) {
                int x = near[j];
                up[x] = up[x] != 0 ? meet(up[x], a) : a;
                if (--waiting[x] == 0) order[seen++] = x;
            }
        }
        // when[a]: the place of a in a walk over the tree
        int[] size = new int[n + 1], when = new int[n + 1], place = new int[n + 1];
        Arrays.fill(size, 1);
        Arrays.fill(place, 1);
        for (int i = n - 1; i > 0; i--) size[up[order[i]]] += size[order[i]];
        int[] byPlace = new int[n + 1];
        for (int i = 1; i < n; i++) {
            int a = order[i], p = up[a];
            when[a] = place[p];
            byPlace[when[a]] = a;
            place[p] += size[a];
            place[a] = when[a] + 1;
        }
        int[] answer = new int[r.length];
        for (int c = 0; c < r.length; c++) {
            int k = teams[c].length;
            int[] t = new int[k];
            for (int i = 0; i < k; i++) t[i] = when[teams[c][i]];
            Arrays.sort(t);
            for (int i = 0; i < k; i++) t[i] = byPlace[t[i]];
            for (int i = 0; i + r[c] - 1 < k; i++) answer[c] += depth[meet(t[i], t[i + r[c] - 1])];
            for (int i = 0; i + r[c] < k; i++) answer[c] -= depth[meet(t[i], t[i + r[c]])];
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] u = new int[m], v = new int[m];
        for (int i = 0; i < m; i++) {
            u[i] = in.nextInt();
            v[i] = in.nextInt();
        }
        int g = in.nextInt();
        int[] r = new int[g];
        int[][] teams = new int[g][];
        for (int i = 0; i < g; i++) {
            teams[i] = new int[in.nextInt()];
            r[i] = in.nextInt();
            for (int j = 0; j < teams[i].length; j++) teams[i][j] = in.nextInt();
        }
        StringBuilder text = new StringBuilder();
        for (int x : riskyStations(n, u, v, r, teams)) text.append(x).append('\n');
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
