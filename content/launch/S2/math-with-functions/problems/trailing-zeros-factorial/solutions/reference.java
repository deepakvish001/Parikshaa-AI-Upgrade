import java.io.*;
import java.util.*;

public class Main {
    // Every zero at the end is one 10 = 2 * 5, and there are more 2s than 5s.
    // So count the 5s: n / 5 + n / 25 + n / 125 + ...
    // Dividing m by 5 each time gives exactly those terms and never overflows.
    static long trailingZeros(long n) {
        long count = 0;
        long m = n;
        while (m >= 5) {
            m /= 5;
            count += m;  // viz: add
        }
        return count;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long n = in.nextLong();
            long answer = trailingZeros(n);
            out.append(answer).append('\n');  // viz: print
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
