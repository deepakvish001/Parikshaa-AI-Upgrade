import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;
    static long[][] g = new long[1502][1504];

    static long walk(String n, boolean withItself) {
        int size = n.length();
        long total = 0;
        for (int length = 2; length < size; length += 2) total = (total + 9 * g[length - 1][1]) % MOD;
        if (size % 2 == 1) return total;
        int[] stack = new int[size];
        int h = 0;
        for (int i = 0; i < size; i++) {
            long add = 0;
            for (int d = i == 0 ? 1 : 0; d < n.charAt(i) - '0'; d++)
                add += g[size - 1 - i][h > 0 && stack[h - 1] == d ? h - 1 : h + 1];
            total = (total + add) % MOD;  // viz: digit
            if (h > 0 && stack[h - 1] == n.charAt(i) - '0') h--;
            else stack[h++] = n.charAt(i) - '0';
        }
        if (withItself && h == 0) total = (total + 1) % MOD;
        return total;
    }

    // lo and hi are strings of digits. Return the count modulo MOD.
    static long countVanishing(String lo, String hi) {
        // TODO: your code here
        return 0;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        // read the input, solve, print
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
