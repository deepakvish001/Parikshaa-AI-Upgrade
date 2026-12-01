import java.io.*;
import java.util.*;

public class Main {
    // The biggest product is 9^18 = 150094635296999121, which fits in long.
    static long digitProduct(long n) {
        // Base case: a one-digit number is its own product.
        if (n < 10) {
            return n;  // viz: base
        }
        // Leap of faith: digitProduct(n / 10) multiplies all digits but the last one.
        long rest = digitProduct(n / 10);  // viz: back
        return (n % 10) * rest;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long n = in.nextLong();
            long answer = digitProduct(n);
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
