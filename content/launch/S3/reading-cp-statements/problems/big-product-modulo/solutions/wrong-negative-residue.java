import java.io.*;
import java.util.*;

public class Main {
    static BufferedReader br;
    static StringTokenizer st;

    static String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    // Bug: reduces after every step with long, so nothing overflows, but uses x % M as it
    // is. In Java -6 % M is -6, so a negative value keeps a negative residue, and the
    // printed product or pair sum is negative: -6 instead of 1000000001.
    public static void main(String[] args) throws IOException {
        br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        final long M = 1_000_000_007L;
        int t = Integer.parseInt(next());
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = Integer.parseInt(next());
            long p = 1, pre = 0, q = 0;
            for (int k = 0; k < n; k++) {
                long r = Long.parseLong(next()) % M;
                q = (q + r * pre) % M;
                pre = (pre + r) % M;
                p = p * r % M;
            }
            out.append(p).append(' ').append(q).append('\n');
        }
        System.out.print(out);
    }
}
