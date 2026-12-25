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

    // seeds[i] is {l, r}, counted from 1. Return {length, blocks} for each.
    static long[][] growSeeds(String s, int[][] seeds) {
        Sam a = new Sam(s);
        int m = a.states;
        int[] places = new int[m], last = new int[m];
        for (int v : a.ends) places[v] = 1;
        for (int i = m - 1; i > 0; i--) places[a.link[a.order[i]]] += places[a.order[i]];
        long[] blocks = new long[m];
        for (int i = m - 1; i > 0; i--) {
            int v = a.order[i];
            last[v] = v;
            for (int c = 0; c < 26; c++) {
                int w = a.nxt[v * 26 + c];
                if (w != 0 && places[w] == places[v]) last[v] = last[w];
            }
            blocks[last[v]] += a.len[v] - a.len[a.link[v]];
        }
        a.link[0] = 0;
        int[][] lift = new int[17][];
        lift[0] = a.link;
        for (int k = 1; k < 17; k++) {
            lift[k] = new int[m];
            for (int v = 0; v < m; v++) lift[k][v] = lift[k - 1][lift[k - 1][v]];
        }
        long[][] answer = new long[seeds.length][2];
        for (int i = 0; i < seeds.length; i++) {
            int v = a.ends[seeds[i][1] - 1], size = seeds[i][1] - seeds[i][0] + 1;
            for (int k = 16; k >= 0; k--) {
                if (a.len[lift[k][v]] >= size) v = lift[k][v];
            }
            answer[i] = new long[] {a.len[last[v]], blocks[last[v]]};  // viz: seed
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        in.nextInt();
        int q = in.nextInt();
        String s = in.next();
        int[][] seeds = new int[q][2];
        for (int[] seed : seeds) {
            seed[0] = in.nextInt();
            seed[1] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (long[] x : growSeeds(s, seeds)) out.append(x[0]).append(' ').append(x[1]).append('\n');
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
