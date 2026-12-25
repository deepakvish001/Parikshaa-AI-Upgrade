import java.io.*;
import java.util.*;

public class Main {
    static int findHead(int[] head, int x) {
        while (head[x] != x) {
            head[x] = head[head[x]];
            x = head[x];
        }
        return x;
    }

    // queries[t] holds {i, d} with i counted from 1.
    static int[] farEchoes(String s, int[][] queries) {
        int n = s.length();
        int[] rk = new int[n], order = new int[n], fresh = new int[n];
        long[] key = new long[n];
        for (int i = 0; i < n; i++) rk[i] = s.charAt(i);
        for (int step = 1;; step *= 2) {
            for (int i = 0; i < n; i++) key[i] = ((long) rk[i] * 100001 + (i + step < n ? rk[i + step] + 1 : 0)) << 17 | i;
            Arrays.sort(key);
            for (int i = 0; i < n; i++) order[i] = (int) (key[i] & 131071);
            fresh[order[0]] = 0;
            for (int i = 1; i < n; i++) fresh[order[i]] = fresh[order[i - 1]] + ((key[i] >> 17) != (key[i - 1] >> 17) ? 1 : 0);
            System.arraycopy(fresh, 0, rk, 0, n);
            if (rk[order[n - 1]] == n - 1) break;
        }
        int[] first = new int[n], follow = new int[n];
        Arrays.fill(first, -1);
        int h = 0;
        for (int p = 0; p < n; p++) {
            if (rk[p] == 0) {
                h = 0;
                continue;
            }
            int other = order[rk[p] - 1];
            while (p + h < n && other + h < n && s.charAt(p + h) == s.charAt(other + h)) h++;
            follow[rk[p]] = first[h];
            first[h] = rk[p];
            if (h > 0) h--;
        }
        int size = 2 * n - 1;
        int[] parent = new int[size], depth = new int[size], low = new int[size], high = new int[size];
        int[] head = new int[n], top = new int[n];
        for (int i = 0; i < size; i++) parent[i] = i;
        for (int p = 0; p < n; p++) low[rk[p]] = high[rk[p]] = p;
        for (int i = 0; i < n; i++) head[i] = top[i] = i;
        int node = n;
        for (int common = n - 1; common >= 0; common--) {
            for (int r = first[common]; r >= 0; r = follow[r]) {
                int a = findHead(head, r - 1), b = findHead(head, r);
                int x = top[a], y = top[b];
                parent[x] = node;
                parent[y] = node;
                depth[node] = common;  // viz: join
                low[node] = Math.min(low[x], low[y]);
                high[node] = Math.max(high[x], high[y]);
                head[b] = a;
                top[a] = node;
                node++;
            }
        }
        int levels = 32 - Integer.numberOfLeadingZeros(size);
        int[][] up = new int[levels][];
        up[0] = parent;
        for (int bit = 1; bit < levels; bit++) {
            up[bit] = new int[size];
            for (int v = 0; v < size; v++) up[bit][v] = up[bit - 1][up[bit - 1][v]];
        }
        int root = size - 1;
        int[] answers = new int[queries.length];
        for (int t = 0; t < queries.length; t++) {
            int i = queries[t][0] - 1, d = queries[t][1];
            int left = i - d, right = i + d;
            if (low[root] > left && high[root] < right) continue;
            int v = rk[i];
            for (int bit = levels - 1; bit >= 0; bit--) {
                int w = up[bit][v];
                if (low[w] > left && high[w] < right) v = w;
            }
            answers[t] = depth[parent[v]];  // viz: ask
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String s = in.next();
        int q = in.nextInt();
        int[][] queries = new int[q][2];
        for (int t = 0; t < q; t++) {
            queries[t][0] = in.nextInt();
            queries[t][1] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int x : farEchoes(s, queries)) out.append(x).append('\n');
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
