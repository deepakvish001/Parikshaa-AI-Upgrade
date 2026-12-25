import java.io.*;
import java.util.*;

public class Main {
    static long gcdOf(long x, long y) {
        while (y != 0) {
            long rest = x % y;
            x = y;
            y = rest;
        }
        return x;
    }

    // m + 2m + ... up to n
    static long sumOfMultiples(long m, long n) {
        long k = n / m;
        long part = m * (k * (k + 1) / 2);  // viz: part
        return part;
    }

    // sum of x in [low, high] that exactly one of a and b divides
    static long oneCoatSum(long low, long high, long a, long b) {
        long c = a / gcdOf(a, b) * b;
        long first = sumOfMultiples(a, high) - sumOfMultiples(a, low - 1);
        long second = sumOfMultiples(b, high) - sumOfMultiples(b, low - 1);
        long both = sumOfMultiples(c, high) - sumOfMultiples(c, low - 1);
        return first + second - 2 * both;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long low = in.nextLong();
            long high = in.nextLong();
            long a = in.nextLong();
            long b = in.nextLong();
            out.append(oneCoatSum(low, high, a, b)).append('\n');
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
