import java.io.*;
import java.util.*;

public class Main {
    // The bigger of two numbers. On a tie both are the same, so either is right.
    static int maxOfTwo(int x, int y) {
        if (x > y) return x;
        return y;
    }

    // The smaller of two numbers.
    static int minOfTwo(int x, int y) {
        if (x < y) return x;
        return y;
    }

    // One test case: one hill station. Read n, then the n readings one by one.
    static void solve(In in, StringBuilder out) throws IOException {
        int n = in.nextInt();
        int first = in.nextInt();
        int hi = first;
        int lo = first;  // viz: start
        for (int i = 1; i < n; i++) {
            int x = in.nextInt();
            hi = maxOfTwo(hi, x);
            lo = minOfTwo(lo, x);  // viz: update
        }
        int swing = hi - lo;
        out.append(swing).append('\n');  // viz: print
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            solve(in, out);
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
