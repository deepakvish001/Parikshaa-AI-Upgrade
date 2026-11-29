import java.io.*;
import java.util.*;

public class Main {
    static long multiply(long a, int b) {
        // Base case: 0 thalis bring 0 rupees.
        if (b == 0) return 0;  // viz: base
        // Leap of faith: multiply(a, b - 1) is the money for b - 1 thalis. One more thali adds a.
        long rest = multiply(a, b - 1);
        long total = a + rest;  // viz: add
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long a = in.nextLong();
            int b = in.nextInt();
            out.append(multiply(a, b)).append('\n');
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
