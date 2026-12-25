import java.io.*;
import java.util.*;

public class Main {
    // paths[i] is {u, v, w}, path 1 first. Return {smallest sum, path number}.
    static long[] bestClearing(int n, int[][] paths) {
        int nodes = 2 * n;
        int[] group = new int[n + 1], top = new int[n + 1], up = new int[nodes], sz = new int[nodes], thick = new int[nodes];
        int[] heavy = new int[nodes], head = new int[nodes], place = new int[nodes], len = new int[nodes];
        for (int x = 1; x <= n; x++) {
            group[x] = top[x] = x;
            sz[x] = 1;
        }
        long[] order = new long[n - 1];
        for (int i = 0; i < n - 1; i++) order[i] = (long) paths[i][2] * 100000 + i;
        Arrays.sort(order);
        int[][] joins = new int[n - 1][];
        int node = n, got = 0;
        long original = 0;
        for (long key : order) {
            int i = (int) (key % 100000);
            int u = paths[i][0], v = paths[i][1], w = paths[i][2], a = u, b = v;
            while (group[a] != a) a = group[a] = group[group[a]];
            while (group[b] != b) b = group[b] = group[group[b]];
            int left = top[a], right = top[b];
            node++;
            up[left] = up[right] = node;
            sz[node] = sz[left] + sz[right];
            thick[node] = w;
            original += (long) w * sz[left] * sz[right];
            group[a] = b;
            top[b] = node;
            joins[got++] = sz[left] <= sz[right] ? new int[] {i, left, u, right, v} : new int[] {i, right, v, left, u};
        }
        for (int x = 1; x < node; x++)
            if (heavy[up[x]] == 0 || sz[x] > sz[heavy[up[x]]]) heavy[up[x]] = x;
        long[] prefix = new long[nodes];
        for (int x = node; x >= 1; x--) {
            int p = up[x];
            head[x] = p != 0 && heavy[p] == x ? head[p] : x;
            place[x] = len[head[x]]++;
            if (p != 0) prefix[x] = prefix[p] + (long) thick[p] * (sz[p] - sz[x]);
        }
        int[][] chains = new int[nodes][];
        for (int x = node; x >= 1; x--) {
            if (head[x] == x) chains[x] = new int[len[x]];
            chains[head[x]][place[x]] = x;
        }
        long saved = -1;
        int chosen = 0;
        for (int[] join : joins) {
            int i = join[0], small = join[1], big = join[3];
            long gain = (long) paths[i][2] * sz[small] * sz[big], below = 0;
            int at = join[2], count = 1, z = 0;
            while (true) {
                int t = join[4];
                while (true) {
                    int h = head[t];
                    if (h <= big && thick[h] <= z) {
                        int p = up[h];
                        if (p != 0 && p <= big && thick[p] <= z) {
                            t = p;
                            continue;
                        }
                        t = h;
                    } else {
                        int lo = 0, hi = place[t];
                        while (lo < hi) {
                            int mid = (lo + hi) / 2, c = chains[h][mid];
                            if (c <= big && thick[c] <= z) hi = mid;
                            else lo = mid + 1;
                        }
                        t = chains[h][lo];
                    }
                    break;
                }
                below += count * ((long) sz[t] * z + prefix[t] - prefix[big]);
                if (at == small) break;
                int p = up[at];
                count = sz[p] - sz[at];
                z = thick[p];
                at = p;
            }
            gain -= below;  // viz: best
            if (gain > saved || (gain == saved && i < chosen)) {
                saved = gain;
                chosen = i;
            }
        }
        return new long[] {original - saved, chosen + 1};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[][] paths = new int[n - 1][3];
        for (int[] p : paths) {
            p[0] = in.nextInt();
            p[1] = in.nextInt();
            p[2] = in.nextInt();
        }
        long[] answer = bestClearing(n, paths);
        System.out.println(answer[0] + " " + answer[1]);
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
