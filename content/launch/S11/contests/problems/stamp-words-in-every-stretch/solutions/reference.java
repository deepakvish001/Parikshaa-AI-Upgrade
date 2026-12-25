import java.io.*;
import java.util.*;

public class Main {
    static final int MAX = 1000000;
    static int[] left = new int[MAX], right = new int[MAX], first = new int[MAX], fin = new int[MAX], gap = new int[MAX];
    static int used = 1;

    static int single(int lo, int hi, int pos) {
        int id = used++;
        first[id] = pos;
        fin[id] = pos;
        if (lo < hi) {
            int mid = (lo + hi) / 2;
            if (pos <= mid) left[id] = single(lo, mid, pos);
            else right[id] = single(mid + 1, hi, pos);
        }
        return id;
    }

    static int unite(int a, int b) {
        if (a == 0) return b;
        if (b == 0) return a;
        if (left[a] == 0 && right[a] == 0) return a;
        int l = unite(left[a], left[b]);
        int r = unite(right[a], right[b]);
        left[a] = l;
        right[a] = r;
        if (l != 0 && r != 0) {
            first[a] = first[l];
            fin[a] = fin[r];
            gap[a] = Math.max(Math.max(gap[l], gap[r]), first[r] - fin[l]);
        } else {
            int c = l != 0 ? l : r;
            first[a] = first[c];
            fin[a] = fin[c];
            gap[a] = gap[c];
        }
        return a;
    }

    // Return the number of different words that are inside every stretch of k letters.
    static long countWords(int n, int k, String s) {
        int cap = 2 * n + 2;
        int[][] edges = new int[cap][26];
        int[] link = new int[cap], length = new int[cap], prefix = new int[n];
        link[0] = -1;
        int states = 1, last = 0;
        for (int i = 0; i < n; i++) {
            int c = s.charAt(i) - 'a';
            int cur = states++;
            length[cur] = length[last] + 1;
            int p = last;
            for (; p >= 0 && edges[p][c] == 0; p = link[p]) edges[p][c] = cur;
            if (p >= 0) {
                int q = edges[p][c];
                if (length[q] == length[p] + 1) {
                    link[cur] = q;
                } else {
                    int clone = states++;
                    edges[clone] = edges[q].clone();
                    length[clone] = length[p] + 1;
                    link[clone] = link[q];
                    for (; p >= 0 && edges[p][c] == q; p = link[p]) edges[p][c] = clone;
                    link[q] = clone;
                    link[cur] = clone;
                }
            }
            last = cur;
            prefix[i] = cur;
        }
        int[] tree = new int[states];
        for (int pos = 1; pos <= n; pos++) tree[prefix[pos - 1]] = single(1, n, pos);
        int[] head = new int[n + 1], next = new int[states];
        for (int v = 1; v < states; v++) {
            next[v] = head[length[v]];
            head[length[v]] = v;
        }
        long total = 0;
        for (int size = n; size > 0; size--) {
            for (int v = head[size]; v != 0; v = next[v]) {
                int x = tree[v];
                int shortest = length[link[v]] + 1;
                int longest = Math.min(Math.min(size, k - gap[x] + 1), fin[x] - n + k);
                if (first[x] <= k && longest >= shortest) total += longest - shortest + 1;
                int up = link[v];
                tree[up] = unite(tree[up], x);  // viz: state
            }
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        String s = in.next();
        System.out.println(countWords(n, k, s));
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
