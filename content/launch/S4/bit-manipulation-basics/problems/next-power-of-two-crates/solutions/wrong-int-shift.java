import java.io.*;
import java.util.*;

// Mistake: builds the answer as 1 << (h + 1) with an int 1. Java takes an int shift count mod
// 32, so for h + 1 >= 32 the "power" is 1 << ((h + 1) % 32), and 1 << 31 is negative. Every
// order above 2^31 gets a wrong answer. The fix is 1L << (h + 1).
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int t = 0; t < q; t++) {
            long x = in.nextLong();
            if ((x & (x - 1)) == 0) {
                out.append("YES\n");
            } else {
                int h = 63 - Long.numberOfLeadingZeros(x);
                long ans = 1 << (h + 1);
                out.append(ans).append('\n');
            }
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
