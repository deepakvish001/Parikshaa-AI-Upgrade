import java.io.*;
import java.util.*;

public class Main {
    static int[] nx, lk, ln, count, ep;
    static int states = 1;

    static void build(String s) {
        int n = s.length();
        nx = new int[(2 * n + 2) * 26];
        lk = new int[2 * n + 2];
        ln = new int[2 * n + 2];
        count = new int[2 * n + 2];
        ep = new int[n + 1];
        lk[0] = -1;
        int last = 0;
        for (int e = 1; e <= n; e++) {
            int c = s.charAt(e - 1) - 'a', cur = states++, p = last;
            ln[cur] = ln[last] + 1;
            count[cur] = 1;
            while (p >= 0 && nx[p * 26 + c] == 0) { nx[p * 26 + c] = cur; p = lk[p]; }
            if (p >= 0) {
                int q = nx[p * 26 + c];
                if (ln[p] + 1 == ln[q]) lk[cur] = q;
                else {
                    int cl = states++;
                    System.arraycopy(nx, q * 26, nx, cl * 26, 26);
                    ln[cl] = ln[p] + 1;
                    lk[cl] = lk[q];
                    while (p >= 0 && nx[p * 26 + c] == q) { nx[p * 26 + c] = cl; p = lk[p]; }
                    lk[q] = cl;
                    lk[cur] = cl;
                }
            }
            last = cur;
            ep[e] = cur;
        }
    }

    static int[] duelScores(String s, int[][] rounds) {
        int n = s.length();
        build(s);
        int[] bucket = new int[n + 1], order = new int[states], top = new int[states];
        for (int v = 0; v < states; v++) bucket[ln[v]]++;
        for (int i = 1; i <= n; i++) bucket[i] += bucket[i - 1];
        for (int v = 0; v < states; v++) order[--bucket[ln[v]]] = v;
        for (int i = states - 1; i > 0; i--) count[lk[order[i]]] += count[order[i]];
        for (int i = states - 1; i > 0; i--) {
            int v = order[i], u = lk[v];
            int got = (ln[v] - ln[u]) % 2 != 0 ? count[v] - top[v] : top[v];
            top[u] = Math.max(top[u], got);
        }
        int[][] up = new int[17][states];
        for (int v = 1; v < states; v++) up[0][v] = lk[v];
        for (int k = 1; k < 17; k++)
            for (int v = 0; v < states; v++) up[k][v] = up[k - 1][up[k - 1][v]];
        int[] out = new int[rounds.length];
        for (int i = 0; i < rounds.length; i++) {
            int size = rounds[i][1] - rounds[i][0] + 1, v = ep[rounds[i][1]];
            for (int k = 16; k >= 0; k--)
                if (ln[up[k][v]] >= size) v = up[k][v];
            int odd = (ln[v] - size) % 2;
            out[i] = odd != 0 ? count[v] - top[v] : top[v]; // viz: round
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String s = in.next();
        int[][] rounds = new int[in.nextInt()][2];
        for (int[] rd : rounds) {
            rd[0] = in.nextInt();
            rd[1] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int v : duelScores(s, rounds)) out.append(v).append('\n');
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
