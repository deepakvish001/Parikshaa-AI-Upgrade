import java.io.*;
import java.util.*;

public class Main {
    static void build(String s, int[] sa, int[] rk, int[] lcp) {
        int n = s.length(), m = 256;
        int[] tmp = new int[n], c = new int[Math.max(n, 256)];
        for (int i = 0; i < n; i++) c[rk[i] = s.charAt(i)]++;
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
            while (i + h < n && j + h < n && s.charAt(i + h) == s.charAt(j + h)) h++;
            lcp[rk[i]] = h;
            if (h > 0) h--;
        }
    }

    static long countReturning(String s, int g) {
        int n = s.length();
        int[] sa = new int[n], rk = new int[n], lcp = new int[n];
        build(s, sa, rk, lcp);
        int[] deep = new int[n + 1], first = new int[n + 1], last = new int[n + 1];
        first[0] = n;
        int top = 0;
        long total = 0;
        for (int p = 1; p <= n; p++) {
            int depth = p < n ? lcp[p] : 0, low = sa[p - 1], high = sa[p - 1];
            while (deep[top] > depth) {
                low = Math.min(low, first[top]);
                high = Math.max(high, last[top]);
                int node = deep[top--];
                int outer = Math.max(depth, deep[top]);
                int fits = Math.min(node, high - low - g);
                total += Math.max(0, fits - outer);  // viz: close
            }
            if (deep[top] == depth) {
                first[top] = Math.min(first[top], low);
                last[top] = Math.max(last[top], high);
            } else {
                deep[++top] = depth; first[top] = low; last[top] = high;  // viz: open
            }
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String s = in.next();
        int g = in.nextInt();
        System.out.println(countReturning(s, g));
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
