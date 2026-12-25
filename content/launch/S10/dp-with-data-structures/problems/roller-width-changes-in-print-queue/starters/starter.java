import java.io.*;
import java.util.*;

public class Main {
    static void update(long[] t, int i, long v) {
        for (; i < t.length; i += i & -i) t[i] = Math.max(t[i], v);
    }

    static long query(long[] t, int i) {
        long v = Long.MIN_VALUE / 4;
        for (; i > 0; i -= i & -i) v = Math.max(v, t[i]);
        return v;
    }

    static long bestEarning(int n, long U, long D, int[] h, long[] w) {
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
