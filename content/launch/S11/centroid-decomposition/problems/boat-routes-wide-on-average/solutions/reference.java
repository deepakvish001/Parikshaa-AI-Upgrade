import java.io.*;
import java.util.*;

public class Main {
    static int[] head, next, to, val, size, parent, order, stack;
    static boolean[] removed;

    static long pairsOf(long[] s, int from, int end) {
        Arrays.sort(s, from, end);
        long found = 0;
        for (int i = from, j = end - 1; i < j;) {
            if (s[i] + s[j] >= 0) { found += j - i; j--; }
            else i++;
        }
        return found;
    }

    // u[i], v[i], w[i] is stretch i, for i = 0..n-2. Return the number of comfortable pairs.
    static long wideRoutes(int n, int T, int[] u, int[] v, int[] w) {
        head = new int[n + 1];
        Arrays.fill(head, -1);
        next = new int[2 * n];
        to = new int[2 * n];
        val = new int[2 * n];
        size = new int[n + 1];
        parent = new int[n + 1];
        order = new int[n];
        stack = new int[n];
        removed = new boolean[n + 1];
        int edges = 0;
        for (int i = 0; i + 1 < n; i++) {
            to[edges] = v[i]; val[edges] = w[i] - T; next[edges] = head[u[i]]; head[u[i]] = edges++;
            to[edges] = u[i]; val[edges] = w[i] - T; next[edges] = head[v[i]]; head[v[i]] = edges++;
        }
        long total = 0;
        int[] todo = new int[n + 1];
        long[] every = new long[n + 1], branch = new long[n + 1], value = new long[n + 1];
        todo[0] = 1;
        int left = 1;
        while (left > 0) {
            int root = todo[--left];
            parent[root] = 0;
            order[0] = root;
            int whole = 1;
            for (int k = 0; k < whole; k++) {
                int x = order[k];
                for (int e = head[x]; e >= 0; e = next[e]) {
                    int y = to[e];
                    if (y != parent[x] && !removed[y]) { parent[y] = x; order[whole++] = y; }
                }
            }
            for (int k = 0; k < whole; k++) size[order[k]] = 1;
            int centre = 0;
            for (int k = whole - 1; k >= 0; k--) {
                int x = order[k], heavy = whole - size[x];
                for (int e = head[x]; e >= 0; e = next[e]) {
                    int y = to[e];
                    if (y != parent[x] && !removed[y]) heavy = Math.max(heavy, size[y]);
                }
                if (heavy * 2 <= whole) { centre = x; break; }
                size[parent[x]] += size[x];
            }
            removed[centre] = true;
            int all = 1;
            every[0] = 0;
            long same = 0;
            for (int f = head[centre]; f >= 0; f = next[f]) {
                int first = to[f];
                if (removed[first]) continue;
                int count = 0, top = 1;
                stack[0] = first;
                parent[first] = centre;
                value[first] = val[f];
                while (top > 0) {
                    int x = stack[--top];
                    branch[count++] = value[x];
                    for (int e = head[x]; e >= 0; e = next[e]) {
                        int y = to[e];
                        if (y != parent[x] && !removed[y]) {
                            parent[y] = x;
                            value[y] = value[x] + val[e];
                            stack[top++] = y;
                        }
                    }
                }
                System.arraycopy(branch, 0, every, all, count);
                all += count;
                same += pairsOf(branch, 0, count);
                todo[left++] = first;
            }
            total += pairsOf(every, 0, all) - same;  // viz: count
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), T = in.nextInt();
        int[] u = new int[n - 1], v = new int[n - 1], w = new int[n - 1];
        for (int i = 0; i + 1 < n; i++) {
            u[i] = in.nextInt();
            v[i] = in.nextInt();
            w[i] = in.nextInt();
        }
        System.out.println(wideRoutes(n, T, u, v, w));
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
