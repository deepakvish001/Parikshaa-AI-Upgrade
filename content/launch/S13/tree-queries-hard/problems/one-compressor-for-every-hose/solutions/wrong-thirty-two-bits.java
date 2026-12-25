import java.io.*;
import java.util.*;

public class Main {
    // p[i] is the cave from which cave i was dug, a[i] the need of its drill, b[i] the loss for each tunnel.
    // Return the answers for the caves 1..n, with 0 in front.
    static long[] pressureNeeded(int n, int[] p, long[] a, long[] b) {
        long[] need = a.clone();
        // The parts of the mine lie one after another. A part: its caves (a cave comes after the one above it), the
        // index of the cave above each one, and the indices in order of the loss.
        int[] cave = new int[2 * n + 2], up = new int[2 * n + 2], order = new int[2 * n + 2], parts = new int[n + 2];
        long[] keys = new long[n];
        for (int i = 0; i < n; i++) {
            cave[i] = i + 1;
            up[i] = i == 0 ? 0 : p[i + 1] - 1;
            keys[i] = b[i + 1] * n + i;
        }
        Arrays.sort(keys);
        for (int i = 0; i < n; i++) order[i] = (int) (keys[i] % n);
        int[] size = new int[n], side = new int[n], dist = new int[n], index = new int[n];
        long[][] steep = new long[2][n], low = new long[2][n], best = new long[2][n + 1];
        int used = n, waiting = 1;
        parts[0] = n;
        while (waiting > 0) {
            int m = parts[--waiting];
            used -= m;
            if (m == 2) {
                int u = cave[used], v = cave[used + 1];
                need[u] = Math.max(need[u], a[v] + b[v]);
                need[v] = Math.max(need[v], a[u] + b[u]);  // viz: pair
                continue;
            }
            int[] oldCave = Arrays.copyOfRange(cave, used, used + m);
            int[] oldUp = Arrays.copyOfRange(up, used, used + m);
            int[] oldOrder = Arrays.copyOfRange(order, used, used + m);
            Arrays.fill(size, 0, m, 1);
            Arrays.fill(dist, 0, m, 0);
            Arrays.fill(side, 0, m, 0);
            int c = m - 1;
            while (size[c] * 2 < m) {
                size[oldUp[c]] += size[c];
                c--;
            }
            // Two groups of branches around cave c: the branch above c is in group 0.
            int d = 0;
            for (int x = c; x != 0;) {
                x = oldUp[x];
                dist[x] = ++d;
            }
            side[c] = 2;
            int[] load = {m - size[c], 0}, deep = {d, 0};
            for (int i = 0; i < m; i++) {
                if (i == c || dist[i] > 0) continue;  // c and the caves above it are done
                int x = oldUp[i];
                if (x == c) {
                    side[i] = load[0] <= load[1] ? 0 : 1;
                    load[side[i]] += size[i];
                    dist[i] = 1;
                } else {
                    side[i] = side[x];
                    dist[i] = dist[x] + 1;
                }
                deep[side[i]] = Math.max(deep[side[i]], dist[i]);
            }
            // The upper border of the lines need = steep * x + low, for x tunnels on the other side of c.
            int[] lines = {0, 0};
            for (int i : oldOrder) {
                if (i == c) continue;
                long[] ks = steep[side[i]], ms = low[side[i]];
                int s = lines[side[i]];
                long k = b[oldCave[i]], y = a[oldCave[i]] + k * dist[i];
                if (s > 0 && ks[s - 1] == k && ms[s - 1] >= y) continue;
                while (s > 0 && ms[s - 1] <= y) s--;
                while (s > 1 && (ms[s - 2] - ms[s - 1]) * (k - ks[s - 1]) >= (ms[s - 1] - y) * (ks[s - 1] - ks[s - 2])) s--;
                ks[s] = k;
                ms[s] = y;
                lines[side[i]] = s + 1;
            }
            for (int g = 0; g < 2; g++) {
                long[] ks = steep[g], ms = low[g];
                int t = 0;
                for (int x = 1; x <= deep[1 - g]; x++) {
                    while (t + 1 < lines[g] && ks[t + 1] * x + ms[t + 1] >= ks[t] * x + ms[t]) t++;
                    best[1 - g][x] = (int) (ks[t] * x + ms[t]);
                }
            }
            for (int i = 0; i < m; i++) {
                if (i != c) need[oldCave[i]] = Math.max(need[oldCave[i]], best[side[i]][dist[i]]);
            }
            for (int g = 0; g < 2; g++) {
                int kept = 0, at = used;
                for (int i = 0; i < m; i++) {
                    if (side[i] == 1 - g) continue;
                    index[i] = kept;
                    cave[used + kept] = oldCave[i];
                    up[used + kept] = kept == 0 ? 0 : index[oldUp[i]];
                    kept++;
                }
                for (int i : oldOrder) {
                    if (side[i] != 1 - g) order[at++] = index[i];
                }
                used += kept;
                parts[waiting + g] = kept;
            }
            waiting += 2;  // viz: split
        }
        return need;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] p = new int[n + 1];
        long[] a = new long[n + 1], b = new long[n + 1];
        for (int i = 2; i <= n; i++) p[i] = in.nextInt();
        for (int i = 1; i <= n; i++) a[i] = in.nextInt();
        for (int i = 1; i <= n; i++) b[i] = in.nextInt();
        long[] answers = pressureNeeded(n, p, a, b);
        StringBuilder text = new StringBuilder();
        for (int i = 1; i <= n; i++) text.append(answers[i]).append(i < n ? ' ' : '\n');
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
