import java.io.*;
import java.util.*;

public class Main {
    // trails[i] = {u, v, t, w}. Return n expected times for villages 1..n.
    static double[] wanderTimes(int n, int[] huts, int[][] trails) {
        int[] head = new int[n + 1], next = new int[2 * n], to = new int[2 * n], width = new int[2 * n];
        Arrays.fill(head, -1);
        double[] top = new double[n + 1], away = new double[n + 1], a = new double[n + 1], b = new double[n + 1], open = new double[n + 1], answer = new double[n + 1];
        int arcs = 0;
        for (int[] e : trails) {
            for (int side = 0; side < 2; side++) {
                int u = e[side], v = e[1 - side];
                to[arcs] = v;
                width[arcs] = e[3];
                next[arcs] = head[u];
                head[u] = arcs++;
                top[u] += (double) e[2] * e[3];
            }
        }
        boolean[] hut = new boolean[n + 1];
        for (int h : huts) hut[h] = true;
        int[] parent = new int[n + 1], up = new int[n + 1], order = new int[n];
        order[0] = 1;
        int size = 1;
        for (int i = 0; i < size; i++) {
            int u = order[i];
            for (int j = head[u]; j >= 0; j = next[j]) {
                int v = to[j];
                if (v != parent[u]) {
                    parent[v] = u;
                    up[v] = width[j];
                    order[size++] = v;
                }
            }
        }
        for (int i = n - 1; i >= 0; i--) {
            int v = order[i], p = parent[v];
            if (hut[v]) {
                open[v] = 1;
            } else {
                double below = up[v] + away[v];
                if (below > 0) {
                    a[v] = top[v] / below;
                    b[v] = up[v] / below;
                    open[v] = away[v] / below;
                }
            }
            if (p > 0) {
                top[p] += up[v] * a[v];  // viz: fold
                away[p] += up[v] * open[v];
            }
        }
        for (int v : order) answer[v] = a[v] + b[v] * answer[parent[v]];  // viz: fill
        return Arrays.copyOfRange(answer, 1, n + 1);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] huts = new int[k];
        for (int i = 0; i < k; i++) huts[i] = in.nextInt();
        int[][] trails = new int[n - 1][4];
        for (int i = 0; i < n - 1; i++)
            for (int j = 0; j < 4; j++) trails[i][j] = in.nextInt();
        StringBuilder text = new StringBuilder();
        for (double x : wanderTimes(n, huts, trails)) text.append(x).append(' ');
        System.out.println(text.toString().trim());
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
