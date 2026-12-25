import java.io.*;
import java.util.*;

public class Main {
    static long countPackings(String s) {
        int n = s.length();
        long[] ways = new long[n + 1];
        ways[0] = 1;
        for (int i = 2; i <= n; i++) {
            long total = 0;
            if (s.charAt(i - 1) == s.charAt(i - 2)) {
                total += ways[i - 2];
                if (i >= 3 && s.charAt(i - 2) == s.charAt(i - 3)) total += ways[i - 3];
            }
            ways[i] = total % 1000000007;  // viz: mango
        }
        return ways[n];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String s = in.next();
        System.out.println(countPackings(s));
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
