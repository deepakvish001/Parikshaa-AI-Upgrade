import java.io.*;
import java.util.*;

public class Main {
    static long evenSum(int n) {
        // Base case: below 2 there is no even number to add.
        if (n < 2) return 0;  // viz: base
        // An odd n is not added: the answer is the same as for n - 1, which is even.
        if (n % 2 == 1) {
            long total = evenSum(n - 1);  // viz: odd
            return total;
        }
        // Leap of faith: evenSum(n - 2) is 2 + 4 + ... + (n - 2). We add n to it.
        long rest = evenSum(n - 2);
        long total = n + rest;  // viz: add
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            out.append(evenSum(n)).append('\n');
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
