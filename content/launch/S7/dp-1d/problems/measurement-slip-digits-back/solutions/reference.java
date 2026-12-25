import java.io.*;
import java.util.*;

public class Main {
    static long countReadings(String s, long lo, long hi) {
        int n = s.length();
        long[] ways = new long[n + 1];
        ways[0] = 1;
        for (int i = 1; i <= n; i++) {
            long value = 0, power = 1, total = 0;
            for (int j = i - 1; j >= 0 && j >= i - 10; j--) {
                value += (s.charAt(j) - '0') * power;
                power *= 10;
                if (s.charAt(j) != '0' && value >= lo && value <= hi) total += ways[j];
            }
            ways[i] = total % 1000000007;  // viz: end
        }
        return ways[n];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long lo = in.nextLong();
        long hi = in.nextLong();
        String s = in.next();
        System.out.println(countReadings(s, lo, hi));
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
