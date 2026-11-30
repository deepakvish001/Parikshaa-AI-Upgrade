import java.io.*;
import java.util.*;

public class Main {
    static long gcdOf(long a, long b) {
        while (b != 0) {
            long r = a % b;
            a = b;
            b = r;
        }
        return a;
    }

    static long lcmOf(long a, long b) {
        return a / gcdOf(a, b) * b;
    }

    // One test case: three bus gaps in minutes; when do all three leave together again?
    static void solve(In in, StringBuilder out) throws IOException {
        long a = in.nextLong(), b = in.nextLong(), c = in.nextLong();
        out.append(lcmOf(lcmOf(a, b), c)).append('\n');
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
