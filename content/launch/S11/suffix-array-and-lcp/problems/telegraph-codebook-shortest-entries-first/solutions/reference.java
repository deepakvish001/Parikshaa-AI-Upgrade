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

    static int[][] tables(int[] values) {
        int levels = 32 - Integer.numberOfLeadingZeros(values.length);
        int[][] rows = new int[levels][];
        rows[0] = values;
        for (int b = 1; b < levels; b++) {
            int half = 1 << (b - 1);
            rows[b] = new int[rows[b - 1].length - half];
            for (int i = 0; i < rows[b].length; i++) rows[b][i] = Math.min(rows[b - 1][i], rows[b - 1][i + half]);
        }
        return rows;
    }

    // For each k: {first place, length} of entry k, or {-1, -1}.
    static int[][] lookUp(String s, long[] ks) {
        int n = s.length(), q = ks.length;
        int[] sa = new int[n], rk = new int[n], lcp = new int[n];
        build(s, sa, rk, lcp);
        int[][] low = tables(lcp), start = tables(sa);
        java.util.List<java.util.List<Integer>> on = new java.util.ArrayList<>(), off = new java.util.ArrayList<>();
        for (int i = 0; i < n + 2; i++) {
            on.add(new java.util.ArrayList<>());
            off.add(new java.util.ArrayList<>());
        }
        for (int p = 0; p < n; p++) {
            on.get(lcp[p] + 1).add(p);
            off.get(n - sa[p] + 1).add(p);
        }
        Integer[] order = new Integer[q];
        for (int i = 0; i < q; i++) order[i] = i;
        java.util.Arrays.sort(order, (a, b) -> Long.compare(ks[a], ks[b]));
        int[][] answers = new int[q][];
        java.util.Arrays.fill(answers, new int[] {-1, -1});
        int[] tree = new int[n + 1];
        int alive = 0, at = 0;
        long before = 0;
        for (int length = 1; length <= n; length++) {
            for (int p : on.get(length)) {
                alive++;
                for (int i = p + 1; i <= n; i += i & -i) tree[i]++;
            }
            for (int p : off.get(length)) {
                alive--;
                for (int i = p + 1; i <= n; i += i & -i) tree[i]--;
            }
            while (at < q && ks[order[at]] <= before + alive) {
                int need = (int) (ks[order[at]] - before), p = 0;
                for (int step = 1 << 16; step > 0; step /= 2)
                    if (p + step <= n && tree[p + step] < need) {
                        p += step;
                        need -= tree[p];
                    }
                int end = p + 1;
                for (int b = low.length - 1; b >= 0; b--)
                    if (end < low[b].length && low[b][end] >= length) end += 1 << b;
                int level = 31 - Integer.numberOfLeadingZeros(end - p);
                int first = Math.min(start[level][p], start[level][end - (1 << level)]);
                answers[order[at]] = new int[] {first + 1, length};  // viz: answer
                at++;
            }
            before += alive;  // viz: length
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String s = in.next();
        int q = in.nextInt();
        long[] ks = new long[q];
        for (int i = 0; i < q; i++) ks[i] = in.nextLong();
        StringBuilder out = new StringBuilder();
        for (int[] a : lookUp(s, ks)) {
            if (a[0] < 0) out.append("-1\n");
            else out.append(a[0]).append(' ').append(a[1]).append('\n');
        }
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
