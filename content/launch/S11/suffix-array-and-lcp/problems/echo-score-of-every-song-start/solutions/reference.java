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

    static long[] echoScores(String s) {
        int n = s.length();
        int[] sa = new int[n], rk = new int[n], lcp = new int[n];
        build(s, sa, rk, lcp);
        long[] score = new long[n];
        int[] values = new int[n], counts = new int[n];
        for (int round = 0; round < 2; round++) {
            int top = 0;
            long total = 0;
            for (int step = 1; step < n; step++) {
                int p = round == 0 ? step : n - 1 - step;
                int value = round == 0 ? lcp[p] : lcp[p + 1], many = 1;
                while (top > 0 && values[top - 1] >= value) {
                    top--;
                    total -= (long) values[top] * counts[top];
                    many += counts[top];
                }
                values[top] = value;
                counts[top++] = many;
                total += (long) value * many;
                if (round == 0) score[sa[p]] += total;  // viz: down
                else score[sa[p]] += total;  // viz: up
            }
        }
        return score;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        for (long x : echoScores(in.next())) out.append(x).append(' ');
        System.out.println(out.toString().trim());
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
