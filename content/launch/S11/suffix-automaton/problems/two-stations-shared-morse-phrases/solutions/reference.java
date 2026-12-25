import java.io.*;
import java.util.*;

public class Main {
    static int[] nx = new int[200005 * 26], lk = new int[200005], ln = new int[200005], mk = new int[200005];
    static int states = 1;

    static int splitState(int p, int q, int c) {
        int cl = states++;
        System.arraycopy(nx, q * 26, nx, cl * 26, 26);
        ln[cl] = ln[p] + 1;
        lk[cl] = lk[q];
        mk[cl] = mk[q];
        while (p >= 0 && nx[p * 26 + c] == q) { nx[p * 26 + c] = cl; p = lk[p]; }
        lk[q] = cl;
        return cl;
    }

    static int extendFrom(int last, int c) {
        int q = nx[last * 26 + c];
        if (q != 0) return ln[q] == ln[last] + 1 ? q : splitState(last, q, c);
        int cur = states++, p = last;
        ln[cur] = ln[last] + 1;
        while (p >= 0 && nx[p * 26 + c] == 0) { nx[p * 26 + c] = cur; p = lk[p]; }
        if (p >= 0) {
            q = nx[p * 26 + c];
            lk[cur] = ln[q] == ln[p] + 1 ? q : splitState(p, q, c);
        }
        return cur;
    }

    static long[] sharedCounts(int[] station, char[] letter) {
        lk[0] = -1;
        int[] last = new int[2];
        long total = 0;
        long[] out = new long[station.length];
        for (int i = 0; i < station.length; i++) {
            int side = station[i] - 1;
            int v = last[side] = extendFrom(last[side], letter[i] - 'a');
            int bit = 1 << side;
            while (v > 0 && (mk[v] & bit) == 0) {
                mk[v] |= bit;
                if (mk[v] == 3) {
                    total += ln[v] - ln[lk[v]]; // viz: both
                }
                v = lk[v];
            }
            out[i] = total;
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        int[] station = new int[q];
        char[] letter = new char[q];
        for (int i = 0; i < q; i++) {
            station[i] = in.nextInt();
            letter[i] = in.next().charAt(0);
        }
        StringBuilder out = new StringBuilder();
        for (long v : sharedCounts(station, letter)) out.append(v).append('\n');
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
