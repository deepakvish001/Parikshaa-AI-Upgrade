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
    static int longestRun(int n, int k, int[] u, int[] v, int[] len, int[] old) {
        graph(n, u, v);
        int best = 0;
        int[] used = new int[n + 1], far = new int[n + 1], todo = new int[n + 1];
        int left = 0;
        todo[left++] = 1;
        while (left > 0) {
            int c = centreOf(todo[--left]);
            gone[c] = true;
            int cap = Math.min(k, total) + 1;
            int[] tree = new int[cap + 1];
            Arrays.fill(tree, -1);
            for (int i = 1; i <= cap; i += i & -i) tree[i] = 0;
            used[c] = 0;
            far[c] = 0;
            for (int q = head[c]; q >= 0; q = nxt[q]) {
                int b = to[q];
                if (gone[b]) continue;
                pe[b] = q >> 1;
                walk(b, c);
                for (int j = 0; j < total; j++) {
                    int x = part[j];
                    used[x] = used[up[x]] + old[pe[x]];
                    far[x] = far[up[x]] + len[pe[x]];
                    int other = -1;
                    for (int i = Math.min(k - used[x] + 1, cap); i > 0; i -= i & -i) other = Math.max(other, tree[i]);
                    if (other >= 0 && far[x] + other > best) best = far[x] + other;  // viz: join
                }
                for (int j = 0; j < total; j++) {
                    int x = part[j];
                    if (used[x] <= k)
                        for (int i = used[x] + 1; i <= cap; i += i & -i) tree[i] = Math.max(tree[i], far[x]);
                }
                todo[left++] = b;
            }
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] u = new int[n - 1], v = new int[n - 1], len = new int[n - 1], old = new int[n - 1];
        for (int i = 0; i < n - 1; i++) {
            u[i] = in.nextInt();
            v[i] = in.nextInt();
            len[i] = in.nextInt();
            old[i] = in.nextInt();
        }
        System.out.println(longestRun(n, k, u, v, len, old));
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
