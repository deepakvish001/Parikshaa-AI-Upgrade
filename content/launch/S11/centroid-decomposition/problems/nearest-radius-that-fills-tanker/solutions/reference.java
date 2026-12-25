import java.io.*;
import java.util.*;

public class Main {
    static int[] head, nxt, to, up, pe, part, size;
    static boolean[] gone;
    static int total;

    static void graph(int n, int[] u, int[] v) {
        head = new int[n + 1];
        Arrays.fill(head, -1);
        nxt = new int[2 * n];
        to = new int[2 * n];
        up = new int[n + 1];
        pe = new int[n + 1];
        part = new int[n + 1];
        size = new int[n + 1];
        gone = new boolean[n + 1];
        for (int e = 0; e < n - 1; e++) {
            to[2 * e] = v[e];
            nxt[2 * e] = head[u[e]];
            head[u[e]] = 2 * e;
            to[2 * e + 1] = u[e];
            nxt[2 * e + 1] = head[v[e]];
            head[v[e]] = 2 * e + 1;
        }
    }

    static void walk(int root, int parent) {
        up[root] = parent;
        part[0] = root;
        total = 1;
        for (int i = 0; i < total; i++) {
            int x = part[i];
            for (int k = head[x]; k >= 0; k = nxt[k]) {
                int y = to[k];
                if (y != up[x] && !gone[y]) {
                    up[y] = x;
                    pe[y] = k >> 1;
                    part[total++] = y;
                }
            }
        }
    }

    static int centreOf(int start) {
        walk(start, 0);
        for (int i = 0; i < total; i++) size[part[i]] = 1;
        for (int i = total - 1; i >= 0; i--) {
            int x = part[i];
            if (2 * size[x] >= total) return x;
            size[up[x]] += size[x];
        }
        return start;
    }
    static int[] smallestReach(int n, int[] a, int[] u, int[] v, int[] s, long[] need) {
        graph(n, u, v);
        int deep = 18;
        int[][] whole = new int[deep][n + 1], own = new int[deep][n + 1], dist = new int[deep][n + 1];
        int[] levels = new int[n + 1], far = new int[n + 1], todo = new int[n + 1];
        List<long[]> sums = new ArrayList<>();
        sums.add(new long[1]);
        int left = 0;
        todo[left++] = 1;
        while (left > 0) {
            int c = centreOf(todo[--left]);
            gone[c] = true;
            far[c] = 0;
            int group = sums.size();
            long[] all = new long[total + 1];
            sums.add(all);
            all[0] = a[c];
            int deepest = 0;
            whole[levels[c]++][c] = group;
            for (int q = head[c]; q >= 0; q = nxt[q]) {
                int b = to[q];
                if (gone[b]) continue;
                pe[b] = q >> 1;
                walk(b, c);
                int mine = sums.size();
                long[] side = new long[total + 1];
                int far2 = 0;
                for (int j = 0; j < total; j++) {
                    int y = part[j];
                    int d = far[y] = far[up[y]] + 1;
                    far2 = Math.max(far2, d);
                    side[d] += a[y];
                    all[d] += a[y];
                    whole[levels[y]][y] = group;
                    own[levels[y]][y] = mine;
                    dist[levels[y]++][y] = d;
                }
                for (int i = 1; i <= far2; i++) side[i] += side[i - 1];
                sums.add(Arrays.copyOf(side, far2 + 1));
                deepest = Math.max(deepest, far2);
                todo[left++] = b;
            }
            for (int i = 1; i <= deepest; i++) all[i] += all[i - 1];
            sums.set(group, Arrays.copyOf(all, deepest + 1));
        }
        int[] answers = new int[s.length];
        for (int k = 0; k < s.length; k++) {
            int at = s[k], low = 0, high = n;
            while (low < high) {
                int mid = (low + high) / 2;
                long water = 0;
                for (int j = 0; j < levels[at]; j++) {
                    int rest = mid - dist[j][at];
                    if (rest < 0) continue;
                    long[] w = sums.get(whole[j][at]);
                    water += w[Math.min(rest, w.length - 1)];
                    if (own[j][at] > 0) {
                        long[] o = sums.get(own[j][at]);
                        water -= o[Math.min(rest, o.length - 1)];
                    }
                }
                if (water >= need[k]) high = mid;  // viz: try
                else low = mid + 1;
            }
            answers[k] = low < n ? low : -1;
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] a = new int[n + 1], u = new int[n - 1], v = new int[n - 1], s = new int[q];
        long[] need = new long[q];
        for (int i = 1; i <= n; i++) a[i] = in.nextInt();
        for (int i = 0; i < n - 1; i++) {
            u[i] = in.nextInt();
            v[i] = in.nextInt();
        }
        for (int k = 0; k < q; k++) {
            s[k] = in.nextInt();
            need[k] = in.nextLong();
        }
        StringBuilder text = new StringBuilder();
        for (int r : smallestReach(n, a, u, v, s, need)) text.append(r).append('\n');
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
