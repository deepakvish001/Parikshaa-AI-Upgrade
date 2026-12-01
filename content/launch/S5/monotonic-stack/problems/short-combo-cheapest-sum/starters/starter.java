import java.io.*;
import java.util.*;

public class Main {
    // Return the number of pairs (x, y) with 1 <= x <= a, 1 <= y <= b and x + y - 1 <= W.
    static long pairsWithin(long a, long b, long W) {
        // TODO: your code here
        return -1;
    }

    // Return the sum, over all combos of at most W consecutive dishes, of the cheapest price in the combo.
    // It can reach about 5 * 10^15: use 64-bit numbers.
    static long shortComboTotal(int[] a, int W) {
        // TODO: your code here
        return -1;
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
