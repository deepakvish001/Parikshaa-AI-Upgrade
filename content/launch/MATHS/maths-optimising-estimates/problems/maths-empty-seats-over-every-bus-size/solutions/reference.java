import java.io.*;
import java.util.*;

public class Main {
    static long emptySeats(long n, long a, long b) {
        long m = n - 1, total = 0, k = a;
        while (k <= b) {
            long q = m / k;
            long end = q == 0 ? b : Math.min(b, m / q);
            long first = (q + 1) * k - n;
            long last = (q + 1) * end - n;
            total += (first + last) * (end - k + 1) / 2;  // viz: block
            k = end + 1;
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long n = in.nextLong();
        long a = in.nextLong();
        long b = in.nextLong();
        System.out.println(emptySeats(n, a, b));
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
