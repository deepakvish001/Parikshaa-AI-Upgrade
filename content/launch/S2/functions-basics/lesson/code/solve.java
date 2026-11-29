import java.io.*;
import java.util.*;

public class Main {
    static long maxOfTwo(long x, long y) {
        if (x > y) return x;
        return y;
    }

    // One test case: read it, work on it, add its answer to out.
    static void solve(In in, StringBuilder out) throws IOException {
        long a = in.nextLong(), b = in.nextLong();
        out.append(maxOfTwo(a, b)).append('\n');
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        int t = in.nextInt();
        while (t-- > 0) solve(in, out);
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
