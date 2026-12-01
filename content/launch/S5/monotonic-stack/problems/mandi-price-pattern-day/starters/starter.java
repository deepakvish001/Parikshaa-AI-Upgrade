import java.io.*;
import java.util.*;

public class Main {
    // Return the first day k (counted from 1) for which there are days i < j < k with
    // a[i] < a[k] < a[j], or -1 if there is no such day. Equal prices do not count.
    // Use a stack of possible peak days, and remember the lowest price before each of them.
    static int firstSettleDay(int[] a) {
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
