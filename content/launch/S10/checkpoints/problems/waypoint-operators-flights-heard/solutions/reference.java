import java.io.*;
import java.util.*;

public class Main {
    // airways[k] = {u, v}, flights[k] = {s, t}. Return the count for waypoints 1..n, in order.
    static int[] heardFlights(int n, int[][] airways, int[][] flights) {
        int[] head = new int[n + 1], to = new int[2 * n], link = new int[2 * n];
        int edges = 0;
        for (int[] e : airways) {
            for (int side = 0; side < 2; side++) {
                edges++;
                to[edges] = e[1 - side];
                link[edges] = head[e[side]];
                head[e[side]] = edges;
            }
        }
        int[] parent = new int[n + 1], depth = new int[n + 1], order = new int[n];
        order[0] = 1;
        int found = 1;
        for (int k = 0; k < found; k++) {
            int x = order[k];
            for (int e = head[x]; e != 0; e = link[e]) {
                int y = to[e];
                if (y != parent[x]) {
                    parent[y] = x;
                    depth[y] = depth[x] + 1;
                    order[found++] = y;
                }
            }
        }
        int[] sub = new int[n + 1], heavy = new int[n + 1], top = new int[n + 1];
        Arrays.fill(sub, 1);
        Arrays.fill(top, 1);
        for (int k = n - 1; k > 0; k--) {
            int x = order[k], p = parent[x];
            sub[p] += sub[x];
            if (heavy[p] == 0 || sub[x] > sub[heavy[p]]) heavy[p] = x;
        }
        for (int k = 1; k < n; k++) {
            int x = order[k], p = parent[x];
            top[x] = heavy[p] == x ? top[p] : x;
        }
        int[] points = new int[n + 1], lines = new int[n + 1];
        for (int[] f : flights) {
            int s = f[0], t = f[1], a = s, b = t;
            while (top[a] != top[b]) {
                if (depth[top[a]] < depth[top[b]]) b = parent[top[b]];
                else a = parent[top[a]];
            }
            int meet = depth[a] < depth[b] ? a : b;
            points[s]++;
            points[t]++;
            points[meet]--;
            points[parent[meet]]--;
            lines[s]++;
            lines[t]++;
            lines[meet] -= 2;
        }
        for (int k = n - 1; k > 0; k--) {
            int x = order[k];
            points[parent[x]] += points[x];
            lines[parent[x]] += lines[x];
        }
        int[] heard = points.clone();
        for (int k = 1; k < n; k++) {
            int child = order[k], p = parent[child];
            heard[p] += points[child] - lines[child];
            heard[child] += points[p] - lines[child];  // viz: airway
        }
        return Arrays.copyOfRange(heard, 1, n + 1);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[][] airways = new int[n - 1][2], flights = new int[q][2];
        for (int[] e : airways) {
            e[0] = in.nextInt();
            e[1] = in.nextInt();
        }
        for (int[] f : flights) {
            f[0] = in.nextInt();
            f[1] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int x : heardFlights(n, airways, flights)) out.append(x).append(' ');
        System.out.println(out);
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
