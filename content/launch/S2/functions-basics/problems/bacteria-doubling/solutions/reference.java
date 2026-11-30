import java.io.*;
import java.util.*;

public class Main {
    // Start from 1 and multiply by base exactly exp times.
    // For exp = 0 the loop never runs, so power(b, 0) = 1. long holds up to about 9.2 * 10^18.
    static long power(long base, int exp) {
        long result = 1;
        for (int i = 0; i < exp; i++) {
            result *= base;  // viz: multiply
        }
        return result;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long s = in.nextLong();
            int h = in.nextInt();
            long cells = s * power(2, h);
            out.append(cells).append('\n');  // viz: print
        }
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
