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

    static final class Matcher {
        final int[] rk;
        final int[][] table = new int[18][];

        Matcher(String s) {
            int n = s.length();
            int[] t = new int[n], sa = new int[n], lcp = new int[n];
            rk = new int[n];
            for (int i = 0; i < n; i++) t[i] = s.charAt(i);
            build(t, sa, rk, lcp);
            table[0] = lcp;
            for (int level = 1, half = 1; 2 * half <= n; level++, half *= 2) {
                int[] last = table[level - 1], row = new int[last.length - half];
                for (int i = 0; i < row.length; i++) row[i] = Math.min(last[i], last[i + half]);
                table[level] = row;
            }
        }

        int ask(int i, int j) {
            int a = Math.min(rk[i], rk[j]), b = Math.max(rk[i], rk[j]);
            int k = 31 - Integer.numberOfLeadingZeros(b - a);
            return Math.min(table[k][a + 1], table[k][b - (1 << k) + 1]);
        }
    }

    static long countThrice(int g, String s) {
        int n = s.length();
        Matcher ahead = new Matcher(s), behind = new Matcher(new StringBuilder(s).reverse().toString());
        long total = 0;
        for (int size = 1; 3L * size + 2L * g <= n; size++) {
            int d = size + g;
            for (int c = 0; c < n - 2 * d; c += size) {
                int a = c + d, b = c + 2 * d;  // viz: check
                if (s.charAt(c) != s.charAt(a) || s.charAt(c) != s.charAt(b)) continue;
                int forward = Math.min(ahead.ask(c, a), ahead.ask(a, b));
                int back = Math.min(behind.ask(n - 1 - c, n - 1 - a), behind.ask(n - 1 - a, n - 1 - b));
                int low = Math.max(c - size + 1, c - back + 1);
                int high = Math.min(c, c + forward - size);
                if (high >= low) total += high - low + 1;
            }
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int g = in.nextInt();
        String s = in.next();
        System.out.println(countThrice(g, s));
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
