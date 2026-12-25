import java.io.*;
import java.util.*;

public class Main {
    static long common(long x, long y) {
        while (y != 0) {
            long rest = x % y;
            x = y;
            y = rest;
        }
        return x;
    }

    // Return {p, q}: the sum of 2 / (k (k + 2)) for a <= k <= b in lowest terms.
    static long[] gulal(long a, long b) {
        long front = a * (a + 1);
        long back = (b + 1) * (b + 2);
        long p = (2 * a + 1) * back - (2 * b + 3) * front;
        long q = front * back;
        long g = common(p, q);  // viz: reduce
        return new long[] {p / g, q / g};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long a = in.nextLong();
            long b = in.nextLong();
            long[] answer = gulal(a, b);
            out.append(answer[0]).append(' ').append(answer[1]).append('\n');
        }
        System.out.print(out);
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
