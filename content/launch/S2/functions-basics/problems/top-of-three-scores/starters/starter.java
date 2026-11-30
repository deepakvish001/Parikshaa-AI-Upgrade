import java.io.*;
import java.util.*;

public class Main {
    // Return the bigger of x and y.
    static long maxOfTwo(long x, long y) {
        // TODO: your code here
        return 0;
    }

    // Return the biggest of a, b and c. Tip: use maxOfTwo twice.
    static long maxOfThree(long a, long b, long c) {
        // TODO: your code here
        return 0;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long a = in.nextLong(), b = in.nextLong(), c = in.nextLong();
            out.append(maxOfThree(a, b, c)).append('\n');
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
