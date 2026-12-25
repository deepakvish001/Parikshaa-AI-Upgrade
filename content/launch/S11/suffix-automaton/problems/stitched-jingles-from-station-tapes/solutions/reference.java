import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;
    static int[] nx = new int[200005 * 26], lk = new int[200005], ln = new int[200005];
    static int states;

    static int newState() {
        Arrays.fill(nx, states * 26, states * 26 + 26, 0);
        return states++;
    }

    static void build(String s) {
        states = 0;
        newState();
        lk[0] = -1;
        ln[0] = 0;
        int last = 0;
        for (int i = 0; i < s.length(); i++) {
            int c = s.charAt(i) - 'a', cur = newState(), p = last;
            ln[cur] = ln[last] + 1;
            lk[cur] = 0;
            while (p >= 0 && nx[p * 26 + c] == 0) { nx[p * 26 + c] = cur; p = lk[p]; }
            if (p >= 0) {
                int q = nx[p * 26 + c];
                if (ln[p] + 1 == ln[q]) lk[cur] = q;
                else {
                    int cl = newState();
                    System.arraycopy(nx, q * 26, nx, cl * 26, 26);
                    ln[cl] = ln[p] + 1;
                    lk[cl] = lk[q];
                    while (p >= 0 && nx[p * 26 + c] == q) { nx[p * 26 + c] = cl; p = lk[p]; }
                    lk[q] = cl;
                    lk[cur] = cl;
                }
            }
            last = cur;
        }
    }

    static long countJingles(String[] tapes) {
        long[] jump = new long[26];
        long total = 0;
        for (int i = tapes.length - 1; i >= 0; i--) {
            build(tapes[i]);
            int n = tapes[i].length();
            int[] cnt = new int[n + 1], order = new int[states];
            for (int v = 0; v < states; v++) cnt[ln[v]]++;
            for (int j = 1; j <= n; j++) cnt[j] += cnt[j - 1];
            for (int v = 0; v < states; v++) order[--cnt[ln[v]]] = v;
            long[] ways = new long[states];
            for (int j = states - 1; j >= 0; j--) {
                int v = order[j];
                long here = 1 + total;
                for (int c = 0; c < 26; c++)
                    if (nx[v * 26 + c] != 0) here += ways[nx[v * 26 + c]] - jump[c];
                ways[v] = ((here % MOD) + MOD) % MOD;
            }
            for (int c = 0; c < 26; c++)
                if (nx[c] != 0) {
                    total += ways[nx[c]] - jump[c];
                    jump[c] = ways[nx[c]]; // viz: jump
                }
            total = ((total % MOD) + MOD) % MOD;
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String[] tapes = new String[in.nextInt()];
        for (int i = 0; i < tapes.length; i++) tapes[i] = in.next();
        System.out.println(countJingles(tapes));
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
