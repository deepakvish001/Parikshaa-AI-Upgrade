import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            long a = in.nextLong(), b = in.nextLong();
            int k = in.nextInt();
            long m = 1;
            for (int i = 0; i < k; i++) m *= 10;  // m = 10^k <= 10^9
            long base = a % m;  // a can be 10^18: reduce it first, so base < 10^9
            long result = 1 % m;  // x^0 = 1, and the statement says 0^0 = 1 too
            long e = b;
            while (e > 0) {
                // result, base < 10^9, so every product is < 10^18 and fits in long
                if (e % 2 == 1) {
                    result = result * base % m;  // viz: take
                }
                base = base * base % m;  // viz: square
                e /= 2;
            }
            String s = Long.toString(result);
            StringBuilder line = new StringBuilder();
            for (int i = s.length(); i < k; i++) line.append('0');
            line.append(s);  // viz: print
            out.append(line).append('\n');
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
