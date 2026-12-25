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

    // run[i]: the longest stretch of t from i that, read backwards, occurs in s.
    static int[] runs(String s, String t) {
        Sam a = new Sam(s);
        int[] run = new int[t.length()];
        int v = 0, size = 0;
        for (int i = t.length() - 1; i >= 0; i--) {
            int c = t.charAt(i) - 'a';
            while (v != 0 && a.nxt[v * 26 + c] == 0) {
                v = a.link[v];
                size = a.len[v];
            }
            if (a.nxt[v * 26 + c] != 0) {
                v = a.nxt[v * 26 + c];
                size++;
            }
            run[i] = size;
        }
        return run;
    }

    // Return the number of parts of t with cost exactly k.
    static long exactPieces(String s, String t, int k) {
        int m = t.length();
        int[] turned = runs(s, t), straight = runs(new StringBuilder(s).reverse().toString(), t);
        int[] far = new int[m + 1], at = new int[m + 1];
        far[m] = m;
        for (int i = 0; i <= m; i++) at[i] = i;
        for (int i = 0; i < m; i++) {
            far[i] = i + Math.max(turned[i], straight[i]);  // viz: reach
        }
        int[] step = far;
        for (int left = k - 1; left > 0; left >>= 1) {
            if ((left & 1) == 1) {
                for (int i = 0; i <= m; i++) at[i] = step[at[i]];
            }
            int[] twice = new int[m + 1];
            for (int i = 0; i <= m; i++) twice[i] = step[step[i]];
            step = twice;
        }
        long total = 0;
        for (int i = 0; i < m; i++) total += far[at[i]] - at[i];
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        in.nextInt();
        in.nextInt();
        int k = in.nextInt();
        String s = in.next(), t = in.next();
        System.out.println(exactPieces(s, t, k));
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
