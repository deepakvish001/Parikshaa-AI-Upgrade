import java.io.*;
import java.util.*;

public class Main {
    static int half(long[] a) {
        return a[1] < 0 || (a[1] == 0 && a[0] < 0) ? 1 : 0;
    }

    static int order(long[] a, long[] b) {
        if (half(a) != half(b)) return half(a) - half(b);
        return Long.signum(a[1] * b[0] - a[0] * b[1]);
    }

    static long bestTwoBeams(long[][] planes) {
        // TODO: your code here
        return 0;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        // read the input, solve, print
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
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
