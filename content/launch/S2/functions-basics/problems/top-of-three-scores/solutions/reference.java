import java.io.*;
import java.util.*;

public class Main {
    // The bigger of two numbers. On a tie both are the same, so either is right.
    static long maxOfTwo(long x, long y) {
        if (x > y) return x;
        return y;
    }

    static long maxOfThree(long a, long b, long c) {
        long best = maxOfTwo(a, b);  // viz: first
        best = maxOfTwo(best, c);    // viz: second
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long a = in.nextLong(), b = in.nextLong(), c = in.nextLong();
            long answer = maxOfThree(a, b, c);
            out.append(answer).append('\n');  // viz: print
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
