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

    static int n;
    static int[] back, rk;
    static int[][] table, first;

    static int raw(int i, int j) {
        int a = Math.min(rk[i], rk[j]), b = Math.max(rk[i], rk[j]);
        int level = 31 - Integer.numberOfLeadingZeros(b - a);
        return Math.min(table[level][a + 1], table[level][b - (1 << level) + 1]);
    }

    static int same(int i, int j) {
        int size = n - Math.max(i, j), k = 0, x = 0, y = 0;
        while (x < first[i].length || y < first[j].length) {
            int a = x < first[i].length ? first[i][x] : n;
            int b = y < first[j].length ? first[j][y] : n;
            int t = Math.min(a, b);
            if (a == t) x++;
            if (b == t) y++;
            if (t >= size) break;
            if (k < t) {
                int got = raw(i + k, j + k);
                if (got < t - k) return Math.min(k + got, size);
            }
            if ((a == t ? 0 : back[i + t]) != (b == t ? 0 : back[j + t])) return t;
            k = t + 1;
        }
        if (k < size) k += raw(i + k, j + k);
        return Math.min(k, size);
    }

    static int order(int i, int j) {
        if (i == j) return 0;
        int k = same(i, j);
        if (k == n - Math.max(i, j)) return j - i;
        int a = java.util.Arrays.binarySearch(first[i], k) >= 0 ? 0 : back[i + k];
        int b = java.util.Arrays.binarySearch(first[j], k) >= 0 ? 0 : back[j + k];
        return a - b;
    }

    static long countShapes(String s) {
        n = s.length();
        back = new int[n];
        int[] last = new int[128];
        java.util.Arrays.fill(last, -1);
        for (int i = 0; i < n; i++) {
            if (last[s.charAt(i)] >= 0) back[i] = i - last[s.charAt(i)];
            last[s.charAt(i)] = i;
        }
        int[] sa = new int[n], lcp = new int[n];
        rk = new int[n];
        build(back, sa, rk, lcp);
        table = new int[16][];
        table[0] = lcp;
        for (int level = 1, half = 1; 2 * half <= n; level++, half *= 2) {
            int[] prev = table[level - 1], row = new int[prev.length - half];
            for (int i = 0; i < row.length; i++) row[i] = Math.min(prev[i], prev[i + half]);
            table[level] = row;
        }
        first = new int[n][];
        int[] seen = new int[128];
        java.util.Arrays.fill(seen, -1);
        for (int i = n - 1; i >= 0; i--) {
            seen[s.charAt(i)] = i;
            int[] places = new int[10];
            int many = 0;
            for (char c = 'a'; c <= 'j'; c++)
                if (seen[c] >= 0) places[many++] = seen[c] - i;
            first[i] = java.util.Arrays.copyOf(places, many);
            java.util.Arrays.sort(first[i]);
        }
        Integer[] starts = new Integer[n];
        for (int i = 0; i < n; i++) starts[i] = i;
        java.util.Arrays.sort(starts, (i, j) -> order(i, j));
        long total = 0;
        for (int p = 0; p < n; p++) {
            int shared = p > 0 ? same(starts[p - 1], starts[p]) : 0;
            total += n - starts[p] - shared;  // viz: add
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        System.out.println(countShapes(in.next()));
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
