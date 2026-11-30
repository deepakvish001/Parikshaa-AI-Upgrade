import java.io.*;
import java.util.*;

public class Main {
    // n can be up to 10^18, which fits in long (the limit is about 9.2 * 10^18).
    static long digitSum(long n) {
        long total = 0;
        while (n > 0) {
            total += n % 10;
            n /= 10;
        }
        return total;
    }

    // Keep replacing n by its digit sum while it has two or more digits.
    static void solve(long n, StringBuilder out) {
        int steps = 0;
        while (n >= 10) {
            n = digitSum(n);
            steps++;  // viz: round
        }
        out.append(n).append(' ').append(steps).append('\n');  // viz: print
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            solve(in.nextLong(), out);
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
