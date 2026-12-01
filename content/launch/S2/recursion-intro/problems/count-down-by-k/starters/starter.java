import java.io.*;
import java.util.*;

public class Main {
    // Add n, n - k, n - 2k, ... to line (separated by single spaces) while the value
    // is above 0, using recursion.
    static void countDown(long n, long k, StringBuilder line) {
        // TODO: your code here
        return;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long n = in.nextLong(), k = in.nextLong();
            StringBuilder line = new StringBuilder();
            countDown(n, k, line);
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
