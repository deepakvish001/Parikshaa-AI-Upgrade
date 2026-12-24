import java.io.*;
import java.util.*;

public class Main {
    static int laceWays(int n) {
        long[] ways = new long[n + 1];
        ways[0] = 1;
        ways[1] = 1;
        for (int length = 2; length <= n; length++) {
            ways[length] = (ways[length - 1] + ways[length - 2]) % 1000000007;  // viz: add
        }
        return (int) ways[n];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        System.out.println(laceWays(in.nextInt()));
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
