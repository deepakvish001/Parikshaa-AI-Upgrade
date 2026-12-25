import java.io.*;
import java.util.*;

public class Main {
    static class Hld {
        int[] par, sz, heavy, dep, top, pos;

        Hld(int n, int[] parent) {
            par = parent;
            sz = new int[n + 1];
            heavy = new int[n + 1];
            dep = new int[n + 1];
            top = new int[n + 1];
            pos = new int[n + 1];
            for (int v = 1; v <= n; v++) sz[v] = 1;
            for (int v = n; v > 1; v--) {
                int p = par[v];
                sz[p] += sz[v];
                if (sz[v] > sz[heavy[p]]) heavy[p] = v;
            }
            int[] room = new int[n + 1];
            top[1] = 1;
            pos[1] = 1;
            room[1] = 2 + sz[heavy[1]];
            for (int v = 2; v <= n; v++) {
                int p = par[v];
                dep[v] = dep[p] + 1;
                if (heavy[p] == v) {
                    pos[v] = pos[p] + 1;
                    top[v] = top[p];
                } else {
                    pos[v] = room[p];
                    room[p] += sz[v];
                    top[v] = v;
                }
                room[v] = pos[v] + 1 + sz[heavy[v]];
            }
        }

        int meet(int u, int v) {
            while (top[u] != top[v]) {
                if (dep[top[u]] < dep[top[v]]) {
                    int t = u;
                    u = v;
                    v = t;
                }
                u = par[top[u]];
            }
            return dep[u] < dep[v] ? u : v;
        }
    }

    static int[] spot, gate;
    static int left, answer;

    static boolean look(int from, int to, int low, int high, boolean up) {
        int lo = bound(from, to, low), hi = bound(from, to, high + 1);
        if (left <= hi - lo) {
            answer = gate[spot[up ? hi - left : lo + left - 1]];
            return true;
        }
        left -= hi - lo;
        return false;
    }

    static int bound(int from, int to, int value) {
        while (from < to) {
            int mid = (from + to) / 2;
            if (spot[mid] < value) from = mid + 1;
            else to = mid;
        }
        return from;
    }

    // parent[i] for i = 2..n and crop[i] for i = 1..n. Each query is {a, b, c, k}.
    static int[] kthGates(int n, int[] parent, int[] crop, int[][] queries) {
        Hld h = new Hld(n, parent);
        gate = new int[n + 1];
        for (int v = 1; v <= n; v++) gate[h.pos[v]] = v;
        int[] start = new int[n + 2];
        for (int v = 1; v <= n; v++) start[crop[v] + 1]++;
        for (int c = 1; c <= n + 1; c++) start[c] += start[c - 1];
        int[] fill = start.clone();
        spot = new int[n];
        for (int p = 1; p <= n; p++) spot[fill[crop[gate[p]]]++] = p;
        int[] answers = new int[queries.length];
        int[][] rising = new int[64][2], falling = new int[64][2];
        for (int i = 0; i < queries.length; i++) {
            int u = queries[i][0], v = queries[i][1], c = queries[i][2];
            int ups = 0, downs = 0;
            while (h.top[u] != h.top[v]) {
                if (h.dep[h.top[u]] >= h.dep[h.top[v]]) {
                    rising[ups][0] = h.pos[h.top[u]];
                    rising[ups++][1] = h.pos[u];
                    u = h.par[h.top[u]];
                } else {
                    falling[downs][0] = h.pos[h.top[v]];
                    falling[downs++][1] = h.pos[v];
                    v = h.par[h.top[v]];
                }
            }
            if (h.dep[u] >= h.dep[v]) {
                rising[ups][0] = h.pos[v];
                rising[ups++][1] = h.pos[u];
            } else {
                falling[downs][0] = h.pos[u];
                falling[downs++][1] = h.pos[v];
            }
            answer = -1;
            left = queries[i][3];
            boolean done = false;
            for (int j = 0; j < ups && !done; j++) done = look(start[c], start[c + 1], rising[j][0], rising[j][1], true);
            for (int j = downs - 1; j >= 0 && !done; j--) done = look(start[c], start[c + 1], falling[j][0], falling[j][1], false);
            answers[i] = answer;  // viz: ask
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] parent = new int[n + 1], crop = new int[n + 1];
        for (int i = 2; i <= n; i++) parent[i] = in.nextInt();
        for (int i = 1; i <= n; i++) crop[i] = in.nextInt();
        int[][] queries = new int[q][4];
        for (int[] query : queries)
            for (int j = 0; j < 4; j++) query[j] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int answer : kthGates(n, parent, crop, queries)) out.append(answer).append('\n');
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
