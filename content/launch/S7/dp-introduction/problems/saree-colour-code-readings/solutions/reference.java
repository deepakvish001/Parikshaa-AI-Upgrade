import java.io.*;
import java.util.*;

public class Main {
    static int countReadings(String slip) {
        int n = slip.length();
        long[] ways = new long[n + 1];
        ways[0] = 1;
        for (int i = 1; i <= n; i++) {
            if (slip.charAt(i - 1) != '0') ways[i] = ways[i - 1];
            if (i >= 2) {
                int two = (slip.charAt(i - 2) - '0') * 10 + (slip.charAt(i - 1) - '0');
                if (two >= 10 && two <= 26) ways[i] = (ways[i] + ways[i - 2]) % 1000000007;
            }
            ways[i] += 0;  // viz: digit
        }
        return (int) ways[n];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        System.out.println(countReadings(in.next()));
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
