import java.io.*;
import java.util.*;

// Wrong: prints the XOR of all codes as seal 2 every day. Each code is in n - 1 pairs, so when
// n is odd that count is even, every code cancels, and seal 2 is 0.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            long s1 = 0, allx = 0;
            for (long i = 1; i <= n; i++) {
                long v = in.nextLong();
                if ((i * (n - i + 1)) % 2 == 1) s1 ^= v;
                allx ^= v;
            }
            out.append(s1).append(' ').append(allx).append('\n');
        }
        System.out.print(out);
    }
}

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
