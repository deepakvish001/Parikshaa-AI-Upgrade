import java.io.*;
import java.util.*;

public class Main {
    // Chore i needs strength at least r[i] and pays p[i]. Helper j has strength s[j].
    // Each helper does at most one chore, each chore is done at most once.
    // Return the largest total pay (it can pass 2^31).
    static long bestPay(int[] r, int[] p, int[] s) {
        // TODO: your code here
        return 0;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        // read the input, solve, print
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
