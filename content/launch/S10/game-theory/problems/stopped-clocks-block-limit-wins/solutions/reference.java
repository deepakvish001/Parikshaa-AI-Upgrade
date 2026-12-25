import java.io.*;
import java.util.*;

public class Main {
    // range i is l[i]..r[i]. big is M. Return the number of limits in 1..M where the second keeper wins.
    static long countLimits(int m, long big, long[] l, long[] r) {
        long gray = 0, plain = 0;
        for (int i = 0; i < m; i++) {
            long a = l[i] - 1, b = r[i];
            gray ^= b ^ (b >> 1) ^ a ^ (a >> 1);
            plain ^= b ^ a;
        }
        long count = 0;
        for (long power = 1; power <= big; power *= 2) {  // viz: level
            long value = (gray & (power - 1)) | (plain & power);
            if (value == 0) {
                count += Math.min(big, 2 * power - 1) - power + 1;  // viz: good
            }
        }
        return count;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt();
        long big = in.nextLong();
        long[] l = new long[m], r = new long[m];
        for (int i = 0; i < m; i++) {
            l[i] = in.nextLong();
            r[i] = in.nextLong();
        }
        System.out.println(countLimits(m, big, l, r));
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
