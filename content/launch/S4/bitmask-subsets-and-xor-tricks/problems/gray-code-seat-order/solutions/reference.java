import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String kind = in.next();
            long val = in.nextLong();
            long ans;
            if (kind.equals("pos")) {
                long i = val;
                ans = i ^ (i >> 1);   // viz: pos
            } else {
                long v = val;
                // bit b of the seat = XOR of the bits b, b + 1, ..., n - 1 of the code
                ans = 0;
                long x = v;
                while (x != 0) {
                    ans ^= x;   // viz: undo
                    x >>= 1;
                }
            }
            out.append(ans).append('\n');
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
