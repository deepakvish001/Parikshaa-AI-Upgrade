import java.io.*;
import java.util.*;

public class Main {
    static void build(int[] s, int[] sa, int[] rk, int[] lcp) {
        int n = s.length, m = 256;
        for (int x : s) if (x >= m) m = x + 1;
        int[] tmp = new int[n], c = new int[Math.max(n, m)];
        for (int i = 0; i < n; i++) c[rk[i] = s[i]]++;
        for (int i = 1; i < m; i++) c[i] += c[i - 1];
        for (int i = n - 1; i >= 0; i--) sa[--c[rk[i]]] = i;
        for (int k = 1;; k *= 2) {
            int p = 0;
            for (int i = Math.max(0, n - k); i < n; i++) tmp[p++] = i;
            for (int i = 0; i < n; i++) if (sa[i] >= k) tmp[p++] = sa[i] - k;
            java.util.Arrays.fill(c, 0);
            for (int i = 0; i < n; i++) c[rk[i]]++;
            for (int i = 1; i < m; i++) c[i] += c[i - 1];
            for (int i = n - 1; i >= 0; i--) sa[--c[rk[tmp[i]]]] = tmp[i];
            System.arraycopy(rk, 0, tmp, 0, n);
            rk[sa[0]] = 0;
            p = 0;
            for (int i = 1; i < n; i++) {
                int a = sa[i - 1], b = sa[i];
                if (tmp[a] != tmp[b] || (a + k < n ? tmp[a + k] : -1) != (b + k < n ? tmp[b + k] : -1)) p++;
                rk[b] = p;
            }
            m = p + 1;
            if (m == n) break;
        }
        for (int i = 0, h = 0; i < n; i++) {
            if (rk[i] == 0) { h = 0; continue; }
            int j = sa[rk[i] - 1];
            while (i + h < n && j + h < n && s[i + h] == s[j + h]) h++;
            lcp[rk[i]] = h;
            if (h > 0) h--;
        }
    }

    static long words, length;

    static void close(int[] node) {
        long here = (long) node[2] * Integer.bitCount(node[1]) - node[3];
        words += here;
        length += here * (node[0] + 2);
    }

    static void attach(int[] node, int mask, int deep) {
        node[1] |= mask;
        if (deep > node[0]) {
            node[2]++;
            node[3] += Integer.bitCount(mask);
        }
    }

    static long[] tellTaleWords(String s) {
        int n = s.length();
        int[] t = new int[n], sa = new int[n], rk = new int[n], lcp = new int[n];
        for (int i = 0; i < n; i++) t[i] = s.charAt(i) - 'a';
        build(t, sa, rk, lcp);
        int[][] st = new int[n + 1][];
        int top = 0;
        st[0] = new int[4];
        for (int p = 1; p <= n; p++) {
            int i = sa[p - 1];
            int mask = i > 0 ? 1 << t[i - 1] : 0, deep = n - i;
            int common = p < n ? lcp[p] : 0;
            while (st[top][0] > common) {
                int[] node = st[top--];
                attach(node, mask, deep);
                close(node);
                deep = node[0];
                mask = node[1];
            }
            if (st[top][0] < common) st[++top] = new int[] {common, 0, 0, 0};
            attach(st[top], mask, deep);  // viz: join
        }
        for (int c : t) st[0][1] |= 1 << c;
        close(st[0]);
        return new long[] {words, length};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long[] answer = tellTaleWords(in.next());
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
