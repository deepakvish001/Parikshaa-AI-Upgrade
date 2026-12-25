import java.io.*;
import java.util.*;

public class Main {
    static long countBundles(String s, int D) {
        final long MOD = 1000000007L;
        int n = s.length();
        int offset = 2 * n + 2, size = 4 * n + 5;
        long[] bucket = new long[size];
        bucket[offset] = 1;
        int total = offset;
        long window = 1, ways = 1;
        for (int i = 0; i < n; i++) {
            if (s.charAt(i) == 'C') {
                total++;
                window += (total + D < size ? bucket[total + D] : 0) - (total - D - 1 >= 0 ? bucket[total - D - 1] : 0);
            } else {
                total--;
                window += (total - D >= 0 ? bucket[total - D] : 0) - (total + D + 1 < size ? bucket[total + D + 1] : 0);
            }
            window = (window % MOD + MOD) % MOD;
            ways = window;  // viz: add
            bucket[total] = (bucket[total] + ways) % MOD;
            window += ways;
        }
        return ways;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        in.nextInt();
        int D = in.nextInt();
        System.out.println(countBundles(in.next(), D));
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
