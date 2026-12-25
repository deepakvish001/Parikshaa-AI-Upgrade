import java.io.*;
import java.util.*;

public class Main {
    static void change(int[] tree, int key, int step) {
        for (; key < tree.length; key += key & -key) tree[key] += step;
    }
    static int belowOrAt(int[] tree, int key) {
        int total = 0;
        for (; key > 0; key &= key - 1) total += tree[key];
        return total;
    }
    static long[] farEnoughPairs(int n, int[] parent, int[] year) {
        int[] depth = new int[n + 1], size = new int[n + 1], heavy = new int[n + 1], child = new int[n + 1], sibling = new int[n + 1];
        int[] start = new int[n + 1], freeAt = new int[n + 1], order = new int[n];
        Arrays.fill(size, 1);
        for (int v = 2; v <= n; v++) depth[v] = depth[parent[v]] + 1;
        for (int v = n; v > 1; v--) {
            int p = parent[v];
            size[p] += size[v];
            sibling[v] = child[p];
            child[p] = v;
            if (heavy[p] == 0 || size[v] > size[heavy[p]]) heavy[p] = v;
        }
        for (int v = 1; v <= n; v++) {
            int p = parent[v];
            if (v > 1) {
                if (heavy[p] == v) start[v] = start[p] + 1;
                else { start[v] = freeAt[p]; freeAt[p] += size[v]; }
            }
            freeAt[v] = start[v] + 1 + (heavy[v] != 0 ? size[heavy[v]] : 0);
            order[start[v]] = v;
        }
        int shift = n;
        int[] low = new int[2 * n + 100001], high = new int[2 * n + 100001];
        long[] answer = new long[n + 1];
        for (int first = n - 1; first >= 0; first--) {
            int head = order[first];
            if (head > 1 && heavy[parent[head]] == head) continue;
            int last = first;
            while (heavy[order[last]] != 0) last++;
            int held = 0;
            for (int at = last; at >= first; at--) {
                int v = order[at], turn = depth[v];
                for (int c = -1; c != 0; c = c < 0 ? child[v] : sibling[c]) {
                    if (c > 0 && c == heavy[v]) continue;
                    int from = c < 0 ? at : start[c], to = c < 0 ? at + 1 : start[c] + size[c];
                    for (int k = from; k < to; k++) {
                        int b = order[k];
                        int over = held - belowOrAt(low, year[b] + depth[b] - 2 * turn + shift);
                        int under = belowOrAt(high, year[b] - depth[b] + 2 * turn - 1 + shift);
                        answer[v] += held - over - under;  // viz: ask
                    }
                    for (int k = from; k < to; k++) {
                        int b = order[k];
                        change(low, year[b] - depth[b] + shift, 1);
                        change(high, year[b] + depth[b] + shift, 1);
                    }
                    held += to - from;
                }
            }
            for (int k = first; k < first + size[head]; k++) {
                int b = order[k];
                change(low, year[b] - depth[b] + shift, -1);
                change(high, year[b] + depth[b] + shift, -1);  // viz: clear
            }
        }
        for (int v = n; v > 1; v--) answer[parent[v]] += answer[v];
        return Arrays.copyOfRange(answer, 1, n + 1);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] parent = new int[n + 1], year = new int[n + 1];
        for (int i = 2; i <= n; i++) parent[i] = in.nextInt();
        for (int i = 1; i <= n; i++) year[i] = in.nextInt();
        long[] answer = farEnoughPairs(n, parent, year);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) out.append(answer[i]).append(i + 1 < n ? " " : "\n");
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
