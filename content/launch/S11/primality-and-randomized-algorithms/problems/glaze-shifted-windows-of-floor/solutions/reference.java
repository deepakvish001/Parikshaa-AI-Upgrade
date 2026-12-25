import java.io.*;
import java.util.*;

public class Main {
    static final int TOP = 1000000;
    static final long P1 = 1000000007L, P2 = 998244353L;

    static int countShifted(int[] pattern, int[] row) {
        int m = pattern.length, n = row.length;
        if (n < m) return 0;
        SplittableRandom rng = new SplittableRandom();
        long b1 = rng.nextLong(2, P1 - 1), b2 = rng.nextLong(2, P2 - 1);
        long[] one = new long[TOP + 1], two = new long[TOP + 1];
        one[0] = two[0] = 1;
        for (int i = 1; i <= TOP; i++) {
            one[i] = one[i - 1] * b1 % P1;
            two[i] = two[i - 1] * b2 % P2;
        }
        long want = 0, ha = 0, hb = 0, s = 0, wa = 0, wb = 0;
        for (int c : pattern) {
            want += c;
            ha = (ha + one[c]) % P1;
            hb = (hb + two[c]) % P2;
        }
        for (int i = 0; i < m; i++) {
            s += row[i];
            wa = (wa + one[row[i]]) % P1;
            wb = (wb + two[row[i]]) % P2;
        }
        int total = 0;
        for (int start = 0; start + m <= n; start++) {
            if (start > 0) {
                int in = row[start + m - 1], out = row[start - 1];
                s += in - out;
                wa = (wa + one[in] - one[out] + P1) % P1;
                wb = (wb + two[in] - two[out] + P2) % P2;
            }
            long diff = s - want;
            long d = diff / m;
            int up = (int) Math.max(d, 0), down = (int) Math.max(-d, 0);
            boolean same = diff % m == 0 && wa * one[down] % P1 == ha * one[up] % P1 && wb * two[down] % P2 == hb * two[up] % P2;
            total += same ? 1 : 0;  // viz: part
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt(), n = in.nextInt();
        int[] pattern = new int[m], row = new int[n];
        for (int i = 0; i < m; i++) pattern[i] = in.nextInt();
        for (int i = 0; i < n; i++) row[i] = in.nextInt();
        System.out.println(countShifted(pattern, row));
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
