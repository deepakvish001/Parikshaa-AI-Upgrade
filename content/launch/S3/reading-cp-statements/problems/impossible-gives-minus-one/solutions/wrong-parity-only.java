import java.io.*;
import java.util.*;

public class Main {
    static BufferedReader br;
    static StringTokenizer st;

    static String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    // Bug: knows only 1 impossible case, "k even and x odd". It misses "k odd, x odd and
    // x < k": there q becomes -1 and it prints -1 + (x + k) / 2 coins. On sample 1 it
    // prints 2 for x = 1, k = 5, where the answer is -1.
    public static void main(String[] args) throws IOException {
        br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int t = Integer.parseInt(next());
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long x = Long.parseLong(next());
            long k = Long.parseLong(next());
            if (k % 2 == 0 && x % 2 == 1) {
                out.append("-1\n");
                continue;
            }
            long q = x / k;
            if ((x - q * k) % 2 == 1) q--;
            out.append(q + (x - q * k) / 2).append('\n');
        }
        System.out.print(out);
    }
}
