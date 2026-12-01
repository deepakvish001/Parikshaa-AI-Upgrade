import java.io.*;
import java.util.*;

public class Main {
    // Return the bigger of x and y.
    static int maxOfTwo(int x, int y) {
        // TODO: your code here
        return 0;
    }

    // Return the smaller of x and y.
    static int minOfTwo(int x, int y) {
        // TODO: your code here
        return 0;
    }

    // One test case: one hill station. Read n, then the n readings one by one.
    static void solve(In in, StringBuilder out) throws IOException {
        int n = in.nextInt();
        int first = in.nextInt();
        int hi = first;
        int lo = first;
        for (int i = 1; i < n; i++) {
            int x = in.nextInt();
            hi = maxOfTwo(hi, x);
            lo = minOfTwo(lo, x);
        }
        out.append(hi - lo).append('\n');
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
