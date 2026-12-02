import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            long l = in.nextLong(), r = in.nextLong();   // up to 10^18: 64 bits
            int shift = 0;
            while (l != r) {   // a bit below the first difference flips somewhere in [l, r]
                l >>= 1;
                r >>= 1;
                shift++;   // viz: shift
            }
            long ans = l << shift;   // l is a long, so this is a 64-bit shift
            out.append(ans).append('\n');   // viz: answer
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
