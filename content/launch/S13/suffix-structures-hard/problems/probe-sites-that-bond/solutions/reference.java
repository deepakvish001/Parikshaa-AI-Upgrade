import java.io.*;
import java.util.*;

public class Main {
    static class Sam {
        // State 0 is the empty pattern. ends[i]: state of the prefix ending at i. order: states by length.
        int states = 1;
        int[] nxt, len, link, ends, order;

        Sam(String s) {
            int n = s.length(), last = 0;
            nxt = new int[(2 * n + 2) * 26];
            len = new int[2 * n + 2];
            link = new int[2 * n + 2];
            ends = new int[n];
            link[0] = -1;
            for (int i = 0; i < n; i++) {
                int c = s.charAt(i) - 'a', cur = states++, p = last;
                len[cur] = i + 1;
                while (p >= 0 && nxt[p * 26 + c] == 0) {
                    nxt[p * 26 + c] = cur;
                    p = link[p];
                }
                if (p >= 0) {
                    int q = nxt[p * 26 + c];
                    if (len[q] == len[p] + 1) {
                        link[cur] = q;
                    } else {
                        int clone = states++;
                        len[clone] = len[p] + 1;
                        link[clone] = link[q];
                        System.arraycopy(nxt, q * 26, nxt, clone * 26, 26);
                        while (p >= 0 && nxt[p * 26 + c] == q) {
                            nxt[p * 26 + c] = clone;
                            p = link[p];
                        }
                        link[q] = clone;
                        link[cur] = clone;
                    }
                }
                ends[i] = cur;
                last = cur;
            }
            int[] start = new int[n + 2];
            for (int v = 0; v < states; v++) start[len[v] + 1]++;
            for (int i = 1; i <= n + 1; i++) start[i] += start[i - 1];
            order = new int[states];
            for (int v = 0; v < states; v++) order[start[len[v]]++] = v;
        }
    }

    static long pairs = 0;
    static int[] tree, stored;
    static int held = 0;

    static void add(int x, int delta) {
        for (; x < tree.length; x += x & -x) tree[x] += delta;
    }

    // First count the pairs of the new lengths with the stored ones, then store the new lengths.
    static void join(int[] line, int from, int to, int depth) {
        for (int i = from; i < to; i++) {
            for (int at = Math.max(0, depth - line[i]); at > 0; at &= at - 1) pairs += tree[at];
        }
        for (int i = from; i < to; i++) {
            if (line[i] < depth) {
                add(line[i], 1);
                stored[held++] = line[i];  // viz: group
            }
        }
    }

    // a[i] is the probe length of the site at s[i]. Return the number of pairs.
    static long bondingPairs(String s, int[] a) {
        int n = s.length();
        Sam sam = new Sam(new StringBuilder(s).reverse().toString());
        int m = sam.states;
        int[] probe = new int[m], weight = new int[m], heavy = new int[m], start = new int[m];
        int[] line = new int[n], head = new int[m], sib = new int[m], path = new int[m];
        for (int j = 0; j < n; j++) {
            probe[sam.ends[j]] = a[n - 1 - j];
            weight[sam.ends[j]] = 1;
        }
        int[] free = weight.clone();
        for (int i = m - 1; i > 0; i--) weight[sam.link[sam.order[i]]] += weight[sam.order[i]];
        for (int i = 1; i < m; i++) {
            int v = sam.order[i], up = sam.link[v];
            sib[v] = head[up];
            head[up] = v;
            if (heavy[up] == 0 || weight[v] > weight[heavy[up]]) heavy[up] = v;
            start[v] = free[up];
            free[up] += weight[v];
            free[v] += start[v];
            if (probe[v] > 0) line[start[v]] = probe[v];
        }
        tree = new int[n + 1];
        stored = new int[n];
        for (int i = 1; i < m; i++) {
            int top = sam.order[i];
            if (sam.link[top] != 0 && heavy[sam.link[top]] == top) continue;
            int size = 0;
            for (int v = top; v != 0; v = heavy[v]) path[size++] = v;
            held = 0;
            while (size > 0) {
                int v = path[--size], depth = sam.len[v];
                if (probe[v] > 0) join(line, start[v], start[v] + 1, depth);
                for (int c = head[v]; c != 0; c = sib[c]) {
                    if (c != heavy[v]) join(line, start[c], start[c] + weight[c], depth);
                }
            }
            for (int k = 0; k < held; k++) add(stored[k], -1);
        }
        return pairs;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        String s = in.next();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(bondingPairs(s, a));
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
