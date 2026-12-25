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

    static int[] seen;
    static int size, letters;

    static int stretchMin(int lo, int hi) {
        int best = letters;
        for (lo += size, hi += size + 1; lo < hi; lo /= 2, hi /= 2) {
            if ((lo & 1) == 1) best = Math.min(best, seen[lo++]);
            if ((hi & 1) == 1) best = Math.min(best, seen[--hi]);
        }
        return best;
    }

    static long countPhrases(String[] logs) {
        int m = logs.length, n = 0;
        for (String s : logs) n += s.length() + 1;
        int[] text = new int[n], owner = new int[n], left = new int[n];
        int at = 0;
        for (int i = 0; i < m; i++) {
            int len = logs[i].length();
            for (int j = 0; j <= len; j++, at++) {
                text[at] = j < len ? logs[i].charAt(j) : '{';
                owner[at] = i;
                left[at] = len - j;
            }
        }
        int[] sa = new int[n], rk = new int[n], lcp = new int[n];
        build(text, sa, rk, lcp);
        letters = n - m;
        size = 1;
        while (size < m) size *= 2;
        seen = new int[2 * size];
        java.util.Arrays.fill(seen, -1);
        long total = 0;
        int[][] st = new int[letters + 2][];
        int top = 0;
        st[0] = new int[] {0, 0, m, -1};
        for (int p = 1; p <= letters; p++) {
            int last = owner[sa[p - 1]];
            seen[last + size] = p - 1;
            for (int node = (last + size) / 2; node > 0; node /= 2) seen[node] = Math.min(seen[2 * node], seen[2 * node + 1]);
            int common = 0;
            if (p < letters) common = Math.min(lcp[p], Math.min(left[sa[p - 1]], left[sa[p]]));  // viz: next
            int start = p - 1, lo = last, hi = last;
            while (st[top][0] > common) {
                int[] node = st[top--];
                start = node[1];
                lo = Math.min(lo, node[2]);
                hi = Math.max(hi, node[3]);
                if (hi > lo && stretchMin(lo, hi) >= start) total += node[0] - Math.max(common, st[top][0]);
            }
            if (st[top][0] < common) st[++top] = new int[] {common, start, lo, hi};
            else {
                st[top][2] = Math.min(st[top][2], lo);
                st[top][3] = Math.max(st[top][3], hi);
            }
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String[] logs = new String[in.nextInt()];
        for (int i = 0; i < logs.length; i++) logs[i] = in.next();
        System.out.println(countPhrases(logs));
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
