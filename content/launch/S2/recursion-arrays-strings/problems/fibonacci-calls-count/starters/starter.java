import java.io.*;
import java.util.*;

public class Main {
    static long calls = 0;

    // Return fib(n) with plain recursion: fib(n - 1) + fib(n - 2).
    // Add 1 to calls every time fib is called (base cases too).
    // Base case: fib(0) = 0, fib(1) = 1.
    static long fib(int n) {
        // TODO: your code here
        return 0;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            calls = 0;
            long value = fib(n);
            out.append(value).append(' ').append(calls).append('\n');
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
