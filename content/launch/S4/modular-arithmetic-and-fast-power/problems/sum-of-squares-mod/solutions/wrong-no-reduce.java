import java.io.*;
import java.util.*;

// Mistake: works out n * (n + 1) * (2n + 1) / 6 directly in a long and takes the remainder only at
// the end. For n above about 1.6 * 10^6 the product passes 2^63 and wraps around.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < q; i++) {
            long n = in.nextLong();
            long s = n * (n + 1) * (2 * n + 1) / 6 % 1000000007L;
            out.append(s).append('\n');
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
