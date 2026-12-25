import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    static long[][] times(long[][] a, long[][] b) {
        int m = a.length;
        long[][] c = new long[m][m];
        for (int i = 0; i < m; i++)
            for (int k = 0; k < m; k++)
                for (int j = 0; j < m; j++) c[i][j] = (c[i][j] + a[i][k] * b[k][j]) % MOD;
        return c;
    }

    static long[] push(long[] v, long[][] a) {
        int m = v.length;
        long[] out = new long[m];
        for (int i = 0; i < m; i++)
            for (int j = 0; j < m; j++) out[j] = (out[j] + v[i] * a[i][j]) % MOD;
        return out;
    }

    // rota[d][i] has '1' at j when the hop i -> j is open in table d. Question i is (n[i], t[i]).
    static long[] callRoutes(String[][] rota, long[] n, int[] t) {
        int size = rota.length, m = rota[0].length;
        long[][][] prefix = new long[size + 1][][];
        prefix[0] = new long[m][m];
        for (int i = 0; i < m; i++) prefix[0][i][i] = 1;
        for (int d = 0; d < size; d++) {
            long[][] table = new long[m][m];
            for (int i = 0; i < m; i++)
                for (int j = 0; j < m; j++) table[i][j] = rota[d][i].charAt(j) - '0';
            prefix[d + 1] = times(prefix[d], table);
        }
        long[][][] power = new long[60][][];
        power[0] = prefix[size];
        for (int b = 1; b < 60; b++) power[b] = times(power[b - 1], power[b - 1]);
        long[] answers = new long[n.length];
        for (int q = 0; q < n.length; q++) {
            long k = n[q] / size;
            int r = (int) (n[q] % size);
            long[] vec = new long[m];
            vec[0] = 1;
            for (int bit = 0; bit < 60; bit++)
                if ((k >> bit & 1) == 1) vec = push(vec, power[bit]);  // viz: jump
            if (r > 0)
                vec = push(vec, prefix[r]);  // viz: rest
            answers[q] = vec[t[q] - 1];
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt(), size = in.nextInt(), q = in.nextInt();
        String[][] rota = new String[size][m];
        for (int d = 0; d < size; d++)
            for (int i = 0; i < m; i++) rota[d][i] = in.next();
        long[] n = new long[q];
        int[] t = new int[q];
        for (int i = 0; i < q; i++) {
            n[i] = in.nextLong();
            t[i] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (long answer : callRoutes(rota, n, t)) out.append(answer).append('\n');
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
