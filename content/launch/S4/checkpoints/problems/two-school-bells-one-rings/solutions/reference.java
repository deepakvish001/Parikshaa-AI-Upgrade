import java.io.*;
import java.util.*;

public class Main {
    // Count the minutes 1..t in which exactly one bell rings.
    static long aloneMinutes(long a, long b, long t) {
        long x = a, y = b;
        while (y != 0) {
            long r = x % y;  // viz: step
            x = y;
            y = r;
        }
        long common = a / x * b;
        return t / a + t / b - 2 * (t / common);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long a = in.nextLong(), b = in.nextLong(), t = in.nextLong();
        System.out.println(aloneMinutes(a, b, t));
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
