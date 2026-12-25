import java.io.*;
import java.util.*;

public class Main {
    static int[][] low;

    static int meet(int x, int y) {  // the lowest common place, x < y
        int j = 31 - Integer.numberOfLeadingZeros(y - x);
        return Math.min(low[j][x + 1], low[j][y + 1 - (1 << j)]);
    }

    // up[i] for i = 2..n; floods has one array of caverns for each forecast. Return the answers.
    static int[] campZones(int n, int[] up, int[][] floods) {
        final int P = 1009;
        int[] size = new int[n + 1], place = new int[n + 1], room = new int[n + 1];
        int[] par = new int[n], depth = new int[n];
        Arrays.fill(size, 1);
        for (int v = n; v > 1; v--) size[up[v]] += size[v];
        // Every cavern gets its place in a depth-first order; par and depth use places.
        room[1] = 1;
        for (int v = 2; v <= n; v++) {
            int x = place[v] = room[up[v]];
            room[up[v]] += size[v];
            room[v] = x + 1;
            par[x] = place[up[v]];
            depth[x] = depth[par[x]] + 1;
        }
        int[] inv = new int[P];
        inv[0] = inv[1] = 1;
        for (int i = 2; i < P; i++) inv[i] = (P - P / i) * inv[P % i] % P;
        int[] prod = new int[n], zeros = new int[n], plus = new int[n], rest = new int[n];
        Arrays.fill(prod, 1);
        for (int x = n - 1; x > 0; x--) {
            plus[x] = zeros[x] > 0 ? 1 : (prod[x] + 1) % P;
            if (plus[x] != 0) prod[par[x]] = prod[par[x]] * plus[x] % P;
            else zeros[par[x]]++;
        }
        for (int x = 1; x < n; x++) {
            int left = zeros[par[x]] - (plus[x] == 0 ? 1 : 0);
            rest[x] = left > 0 ? 0 : prod[par[x]] * inv[plus[x]] % P;
        }
        int levels = 1;
        while ((1 << levels) <= n) levels++;
        int[][] jump = new int[levels][n], mul = new int[levels][n], add = new int[levels][n];
        low = new int[levels][n];
        jump[0] = par;
        low[0] = par;
        mul[0] = rest;
        add[0] = rest;
        for (int j = 0; j + 1 < levels; j++) {
            for (int x = 0; x < n; x++) {
                int t = jump[j][x];
                jump[j + 1][x] = jump[j][t];
                mul[j + 1][x] = mul[j][t] * mul[j][x] % P;
                add[j + 1][x] = (mul[j][t] * add[j][x] + add[j][t]) % P;
                int y = x + (1 << j);
                low[j + 1][x] = y < n ? Math.min(low[j][x], low[j][y]) : low[j][x];
            }
        }
        int[] now = new int[n], gone = new int[n], answers = new int[floods.length];
        boolean[] wet = new boolean[n];
        for (int q = 0; q < floods.length; q++) {
            int k = floods[q].length;
            int[] points = new int[2 * k];
            for (int i = 0; i < k; i++) {
                points[i] = place[floods[q][i]];
                wet[points[i]] = true;
            }
            Arrays.sort(points, 0, k);
            for (int i = 0; i + 1 < k; i++) points[k + i] = meet(points[i], points[i + 1]);
            points[2 * k - 1] = 0;
            Arrays.sort(points);
            int m = 0;
            for (int x : points) if (m == 0 || points[m - 1] != x) points[m++] = x;
            for (int i = 0; i < m; i++) {
                now[points[i]] = prod[points[i]];
                gone[points[i]] = zeros[points[i]];
            }
            int f = 0;
            for (int i = m - 1; i >= 0; i--) {
                int x = points[i];
                f = wet[x] || gone[x] > 0 ? 0 : now[x];  // viz: count
                if (i == 0) break;
                int top = meet(points[i - 1], x);
                for (int d = depth[x] - depth[top] - 1, j = 0; d > 0; d >>= 1, j++) {
                    if ((d & 1) == 1) {
                        f = (mul[j][x] * f + add[j][x]) % P;
                        x = jump[j][x];
                    }
                }
                if (plus[x] == 0) gone[top]--;
                now[top] = now[top] * inv[plus[x]] % P * (f + 1) % P;
            }
            answers[q] = f;
            for (int v : floods[q]) wet[place[v]] = false;
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] up = new int[n + 1];
        for (int i = 2; i <= n; i++) up[i] = in.nextInt();
        int[][] floods = new int[q][];
        for (int i = 0; i < q; i++) {
            floods[i] = new int[in.nextInt()];
            for (int j = 0; j < floods[i].length; j++) floods[i][j] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int x : campZones(n, up, floods)) out.append(x).append('\n');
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
