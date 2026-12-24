import java.io.*;
import java.util.*;

public class Main {
    static int countWays(String s, String t) {
        final int mod = 1000000007;
        int m = t.length(), last = 0;
        char[] want = t.toCharArray();
        int[] ways = new int[m + 1];
        ways[0] = 1;
        for (char c : s.toCharArray()) {
            for (int j = m; j >= 1; j--)
                if (want[j - 1] == c) ways[j] = (ways[j] + ways[j - 1]) % mod;
            last = ways[m];  // viz: letter
        }
        return last;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String s = in.next();
        String t = in.next();
        System.out.println(countWays(s, t));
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
