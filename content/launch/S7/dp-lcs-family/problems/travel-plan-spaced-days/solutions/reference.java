import java.io.*;
import java.util.*;

public class Main {
    static int tripWays(String s, String t, int lo, int hi) {
        long mod = 1000000007L;
        int n = s.length();
        long[] ways = new long[n];
        long[] total = new long[n + 1];
        for (int i = 0; i < n; i++) ways[i] = s.charAt(i) == t.charAt(0) ? 1 : 0;
        for (int k = 1; k < t.length(); k++) {
            for (int i = 0; i < n; i++) total[i + 1] = total[i] + ways[i];
            ways = new long[n];
            for (int i = lo; i < n; i++) {
                if (s.charAt(i) == t.charAt(k)) {
                    ways[i] = (total[i - lo + 1] - total[i > hi ? i - hi : 0]) % mod;  // viz: add
                }
            }
        }
        long answer = 0;
        for (long w : ways) answer = (answer + w) % mod;
        return (int) answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int lo = in.nextInt();
        int hi = in.nextInt();
        String s = in.next();
        String t = in.next();
        System.out.println(tripWays(s, t, lo, hi));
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
