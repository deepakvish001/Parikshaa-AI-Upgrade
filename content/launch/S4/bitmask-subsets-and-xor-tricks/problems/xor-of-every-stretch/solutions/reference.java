import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            long s1 = 0;     // XOR of the checksums of all stretches
            long allx = 0;   // XOR of all codes
            for (long i = 1; i <= n; i++) {
                long v = in.nextLong();
                // tiffin i is in i * (n - i + 1) stretches; only an odd count leaves it in the XOR
                long cnt = i * (n - i + 1);
                if (cnt % 2 == 1) s1 ^= v;   // viz: count
                allx ^= v;
            }
            // in the pairs, every code appears n - 1 times
            long s2 = ((n - 1) % 2 == 1) ? allx : 0;
            out.append(s1).append(' ').append(s2).append('\n');   // viz: day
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
