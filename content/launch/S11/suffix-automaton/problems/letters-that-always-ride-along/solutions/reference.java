import java.io.*;
import java.util.*;

public class Main {
    static int[] nx, lk, ln, ep;
    static int states = 1;

    static void build(String s) {
        int n = s.length();
        nx = new int[(2 * n + 2) * 26];
        lk = new int[2 * n + 2];
        ln = new int[2 * n + 2];
        ep = new int[n + 1];
        lk[0] = -1;
        int last = 0;
        for (int e = 1; e <= n; e++) {
            int c = s.charAt(e - 1) - 'a', cur = states++, p = last;
            ln[cur] = ln[last] + 1;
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

    static int[][] forcedAround(String s, int[][] queries) {
        int n = s.length();
        build(s);
        int[] cnt = new int[n + 1], order = new int[states];
        for (int v = 0; v < states; v++) cnt[ln[v]]++;
        for (int i = 1; i <= n; i++) cnt[i] += cnt[i - 1];
        for (int v = 0; v < states; v++) order[--cnt[ln[v]]] = v;
        boolean[] atEnd = new boolean[states];
        for (int v = ep[n]; v > 0; v = lk[v]) atEnd[v] = true;
        int[] right = new int[states];
        for (int i = states - 1; i >= 0; i--) {
            int v = order[i], degree = 0, w = 0;
            for (int c = 0; c < 26; c++)
                if (nx[v * 26 + c] != 0) { degree++; w = nx[v * 26 + c]; }
            if (!atEnd[v] && degree == 1) right[v] = right[w] + 1;
        }
        int[][] up = new int[17][states];
        for (int v = 1; v < states; v++) up[0][v] = lk[v];
        for (int k = 1; k < 17; k++)
            for (int v = 0; v < states; v++) up[k][v] = up[k - 1][up[k - 1][v]];
        int[][] out = new int[queries.length][];
        for (int i = 0; i < queries.length; i++) {
            int size = queries[i][1] - queries[i][0] + 1, v = ep[queries[i][1]];
            for (int k = 16; k >= 0; k--)
                if (ln[up[k][v]] >= size) v = up[k][v];
            out[i] = new int[] {ln[v] - size, right[v]}; // viz: answer
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String s = in.next();
        int[][] queries = new int[in.nextInt()][2];
        for (int[] qr : queries) {
            qr[0] = in.nextInt();
            qr[1] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int[] a : forcedAround(s, queries)) out.append(a[0]).append(' ').append(a[1]).append('\n');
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
