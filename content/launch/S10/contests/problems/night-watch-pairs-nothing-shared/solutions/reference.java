import java.io.*;
import java.util.*;

public class Main {
    // p[i], t[i], s[i]: patrol, tent and school of scout i. Return the number of pairs.
    static long watchPairs(int n, int[] p, int[] t, int[] s) {
        long total = 0;
        long[] key = new long[n];
        for (int mask = 0; mask < 8; mask++) {
            for (int i = 0; i < n; i++) {
                long a = (mask & 1) != 0 ? p[i] : 0;
                long b = (mask & 2) != 0 ? t[i] : 0;
                long c = (mask & 4) != 0 ? s[i] : 0;
                key[i] = (a << 40) | (b << 20) | c;
            }
            Arrays.sort(key);
            long same = 0, run = 0;
            for (int i = 0; i < n; i++) {
                run = (i > 0 && key[i] == key[i - 1]) ? run + 1 : 0;
                same += run;
            }
            total += Integer.bitCount(mask) % 2 != 0 ? -same : same;  // viz: mask
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] p = new int[n], t = new int[n], s = new int[n];
        for (int i = 0; i < n; i++) {
            p[i] = in.nextInt();
            t[i] = in.nextInt();
            s[i] = in.nextInt();
        }
        System.out.println(watchPairs(n, p, t, s));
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
