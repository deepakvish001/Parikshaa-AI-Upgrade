import java.io.*;
import java.util.*;

public class Main {
    static int nodes;
    static int[][] res;
    static int[] level, at, minutes;
    static String[] can;
    static int[][] share;

    static void reach(int s) {
        level = new int[nodes];
        Arrays.fill(level, -1);
        level[s] = 0;
        int[] q = new int[nodes];
        q[0] = s;
        int size = 1;
        for (int h = 0; h < size; h++)
            for (int v = 0; v < nodes; v++)
                if (res[q[h]][v] > 0 && level[v] < 0) {
                    level[v] = level[q[h]] + 1;
                    q[size++] = v;
                }
    }

    static int push(int u, int t, int limit) {
        if (u == t) return limit;
        for (; at[u] < nodes; at[u]++) {
            int v = at[u];
            if (res[u][v] > 0 && level[v] == level[u] + 1) {
                int got = push(v, t, Math.min(limit, res[u][v]));
                if (got > 0) {
                    res[u][v] -= got;
                    res[v][u] += got;
                    return got;
                }
            }
        }
        return 0;
    }

    static void solve(int[] dancers, int[] all) {
        if (dancers.length == 0) return;
        int[] slots = new int[all.length];
        int used = 0, have = 0, count = dancers.length;
        for (int j : all)
            for (int i : dancers)
                if (can[i].charAt(j) == '1') {
                    slots[used++] = j;
                    have += minutes[j];
                    break;
                }
        if (have == 0) return;
        nodes = count + used + 2;
        int s = 0, t = nodes - 1;
        res = new int[nodes][nodes];
        for (int a = 0; a < count; a++) {
            res[s][1 + a] = have;
            for (int b = 0; b < used; b++)
                if (can[dancers[a]].charAt(slots[b]) == '1') res[1 + a][1 + count + b] = 1000000000;
        }
        for (int b = 0; b < used; b++) res[1 + count + b][t] = minutes[slots[b]] * count;
        int flow = 0;
        while (true) {  // viz: split
            reach(s);
            if (level[t] < 0) break;
            at = new int[nodes];
            int got;
            while ((got = push(s, t, 1000000000)) > 0) flow += got;
        }
        if (flow == have * count) {
            int x = have, y = count;
            while (y > 0) {
                int z = x % y;
                x = y;
                y = z;
            }
            for (int i : dancers) share[i] = new int[] {have / x, count / x};
            return;
        }
        int[] poor = new int[count], rest = new int[count];
        int p = 0, q = 0;
        for (int a = 0; a < count; a++)
            if (level[1 + a] >= 0) poor[p++] = dancers[a];
            else rest[q++] = dancers[a];  // viz: cut
        int[] taken = new int[used], others = new int[used];
        int x = 0, y = 0;
        for (int b = 0; b < used; b++) {
            boolean mine = false;
            for (int a = 0; a < p; a++) mine = mine || can[poor[a]].charAt(slots[b]) == '1';
            if (mine) taken[x++] = slots[b];
            else others[y++] = slots[b];
        }
        int[] first = Arrays.copyOf(poor, p), second = Arrays.copyOf(rest, q);
        int[] mineSlots = Arrays.copyOf(taken, x), otherSlots = Arrays.copyOf(others, y);
        solve(first, mineSlots);
        solve(second, otherSlots);
    }
    // Return k rows {p, q}, the share of each dancer in lowest terms.
    static int[][] fairShares(int k, int m, int[] times, String[] rows) {
        minutes = times;
        can = rows;
        share = new int[k][];
        int[] dancers = new int[k], slots = new int[m];
        for (int i = 0; i < k; i++) {
            dancers[i] = i;
            share[i] = new int[] {0, 1};
        }
        for (int j = 0; j < m; j++) slots[j] = j;
        solve(dancers, slots);
        return share;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int k = in.nextInt(), m = in.nextInt();
        int[] times = new int[m];
        for (int j = 0; j < m; j++) times[j] = in.nextInt();
        String[] rows = new String[k];
        for (int i = 0; i < k; i++) rows[i] = in.next();
        for (int[] pair : fairShares(k, m, times, rows)) System.out.println(pair[0] + " " + pair[1]);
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
