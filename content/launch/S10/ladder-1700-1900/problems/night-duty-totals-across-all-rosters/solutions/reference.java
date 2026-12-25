import java.io.*;
import java.util.*;

public class Main {
    static final long M = 998244353L;

    static long[][] multiply(long[][] x, long[][] y) {
        long[][] out = new long[x.length][y[0].length];
        for (int i = 0; i < x.length; i++)
            for (int k = 0; k < y.length; k++)
                for (int j = 0; j < y[0].length; j++) out[i][j] = (out[i][j] + x[i][k] * y[k][j]) % M;
        return out;
    }

    static long[][] add(long[][] x, long[][] y) {
        long[][] out = new long[x.length][x[0].length];
        for (int i = 0; i < x.length; i++)
            for (int j = 0; j < x[0].length; j++) out[i][j] = (x[i][j] + y[i][j]) % M;
        return out;
    }

    static long[] nightTotals(long D, int A, long[][] fixed) {
        int S = 2 * A + 1;
        int[] kind = new int[S];
        for (int j = 1; j < S; j++) kind[j] = j <= A ? 1 : 2;
        long[][] step = new long[S][S], night = new long[S][S];
        for (int i = 0; i < S; i++) step[i][0] = 1;
        step[0][1] = step[0][A + 1] = 1;
        for (int k = 1; k < A; k++) step[k][k + 1] = step[k][A + k + 1] = step[A + k][A + k + 1] = 1;
        for (int i = 0; i < S; i++)
            for (int j = 0; j < S; j++) night[i][j] = kind[j] == 2 ? step[i][j] : 0;
        long[][][] P = new long[60][][], Q = new long[60][][];
        P[0] = step;
        Q[0] = night;
        for (int bit = 1; bit < 60; bit++) {
            P[bit] = multiply(P[bit - 1], P[bit - 1]);
            Q[bit] = add(multiply(P[bit - 1], Q[bit - 1]), multiply(Q[bit - 1], P[bit - 1]));
        }
        Arrays.sort(fixed, (u, v) -> Long.compare(u[0], v[0]));
        long[][] count = new long[1][S], total = new long[1][S];
        count[0][0] = 1;
        long at = 0;
        for (int f = 0; f <= fixed.length; f++) {
            long days = f < fixed.length ? fixed[f][0] - 1 - at : D - at;
            for (int bit = 0; bit < 60; bit++)
                if ((days >> bit & 1) == 1) {
                    total = add(multiply(total, P[bit]), multiply(count, Q[bit]));
                    count = multiply(count, P[bit]);  // viz: jump
                }
            if (f == fixed.length) break;
            count = multiply(count, step);
            total = multiply(total, step);
            for (int j = 0; j < S; j++)
                if (kind[j] != fixed[f][1]) count[0][j] = total[0][j] = 0;  // viz: fix
            if (fixed[f][1] == 2) total = add(total, count);
            at = fixed[f][0];
        }
        long rosters = 0, nights = 0;
        for (int j = 0; j < S; j++) {
            rosters = (rosters + count[0][j]) % M;
            nights = (nights + total[0][j]) % M;
        }
        return new long[] {rosters, nights};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long D = in.nextLong();
        int A = in.nextInt(), m = in.nextInt();
        long[][] fixed = new long[m][2];
        for (int i = 0; i < m; i++) {
            fixed[i][0] = in.nextLong();
            fixed[i][1] = in.nextLong();
        }
        long[] answer = nightTotals(D, A, fixed);
        System.out.println(answer[0] + " " + answer[1]);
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
