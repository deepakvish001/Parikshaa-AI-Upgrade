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

    static long[] byFirstLetter(String s) {
        int n = s.length();
        int[] t = new int[n], sa = new int[n], rk = new int[n], lcp = new int[n];
        for (int i = 0; i < n; i++) t[i] = s.charAt(i);
        build(t, sa, rk, lcp);
        long[] found = new long[26];
        for (int p = 0; p < n; p++) {
            int i = sa[p];
            found[s.charAt(i) - 'a'] += n - i - lcp[p];  // viz: add
        }
        return found;
    }

    static long countTelegrams(String a, String b) {
        long[] start = byFirstLetter(a);
        long[] end = byFirstLetter(new StringBuilder(a).reverse().toString());
        long[] other = byFirstLetter(b);
        long blocks = 0, total = 0;
        for (long x : start) blocks += x;
        for (int c = 0; c < 26; c++) {
            if (other[c] == 0) continue;
            long extend = end[c] > 0 ? end[c] - 1 : 0;
            total += (blocks - extend) * other[c] + extend;
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String a = in.next();
        String b = in.next();
        System.out.println(countTelegrams(a, b));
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
