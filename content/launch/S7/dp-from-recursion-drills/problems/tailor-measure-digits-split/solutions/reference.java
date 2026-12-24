import java.io.*;
import java.util.*;

public class Main {
    static int splitWays(String s, int lo, int hi) {
        int n = s.length();
        long[] ways = new long[n + 1];
        ways[0] = 1;
        for (int i = 1; i <= n; i++) {
            long total = 0;
            for (int len = 1; len <= 3 && len <= i; len++) {
                if (s.charAt(i - len) == '0') continue;
                int value = Integer.parseInt(s.substring(i - len, i));
                if (value >= lo && value <= hi) total += ways[i - len];
            }
            ways[i] = total % 1000000007;  // viz: prefix
        }
        return (int) ways[n];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String s = in.next();
        int lo = in.nextInt(), hi = in.nextInt();
        System.out.println(splitWays(s, lo, hi));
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
