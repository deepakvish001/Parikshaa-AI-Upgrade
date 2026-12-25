import java.io.*;
import java.util.*;

public class Main {
    static final long M = 998244353;

    static long power(long base, long e) {
        long result = 1;
        while (e > 0) {
            if ((e & 1) == 1) result = result * base % M;
            base = base * base % M;
            e >>= 1;
        }
        return result;
    }

    // a, b, h are indexed from 1, junctions from 0. Return the value of every junction mod 998244353.
    static long[] rideMinutes(int n, int[] junctions, int[] a, int[] b, int[] h) {
        long inverse = power(100, M - 2);
        int k = junctions.length;
        int[] number = new int[n + 1];
        for (int m = 0; m < k; m++) number[junctions[m]] = m + 1;
        long[] after = new long[k + 1];
        after[0] = 1;
        long[][] table = new long[k][];
        int made = 0, i = junctions[0];
        for (int step = 0; step < n; step++) {
            i = i > 1 ? i - 1 : n;
            long go = a[i] * inverse % M;
            long[] here = new long[k + 1];
            for (int c = 0; c <= k; c++) here[c] = after[c] * go % M;  // viz: step
            here[h[i] - 1] = (here[h[i] - 1] + b[i] * inverse) % M;
            here[k] = (here[k] + 1) % M;
            int m = number[i] - 1;
            if (m < 0) {
                after = here;
            } else {
                long[] row = new long[k + 1];
                for (int c = 0; c < k; c++) row[c] = (M - here[c]) % M;
                row[k] = here[k];
                row[m] = (row[m] + 1) % M;
                table[made++] = row;
                after = new long[k + 1];
                after[m] = 1;
            }
        }
        for (int c = 0; c < k; c++) {
            int p = c;
            while (table[p][c] == 0) p++;
            long[] swap = table[c];
            table[c] = table[p];
            table[p] = swap;
            long scale = power(table[c][c], M - 2);
            for (int x = 0; x <= k; x++) table[c][x] = table[c][x] * scale % M;
            for (int r = 0; r < k; r++) {
                long f = table[r][c];
                if (r == c || f == 0) continue;
                for (int x = 0; x <= k; x++) table[r][x] = (table[r][x] - f * table[c][x] % M + M) % M;
            }
        }
        long[] answer = new long[k];
        for (int c = 0; c < k; c++) answer[c] = table[c][k];
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] junctions = new int[k], a = new int[n + 1], b = new int[n + 1], h = new int[n + 1];
        for (int m = 0; m < k; m++) junctions[m] = in.nextInt();
        for (int i = 1; i <= n; i++) {
            a[i] = in.nextInt();
            b[i] = in.nextInt();
            h[i] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (long v : rideMinutes(n, junctions, a, b, h)) out.append(v).append(' ');
        System.out.println(out.toString().trim());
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
