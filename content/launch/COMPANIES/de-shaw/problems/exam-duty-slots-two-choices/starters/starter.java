import java.io.*;
import java.util.*;

public class Main {
    static int[] a, b;
    static long[] w;
    static long pay(int i, int slot) {
        return slot == b[i] && a[i] != b[i] ? w[i] : 0;
    }
    // Teacher i may take slot a[i] for free or b[i] for w[i]. Return the smallest total, or -1.
    static long cheapestDuty(int m) {
        // TODO: your code here
        return 0;
    }
    public static void main(String[] args) throws IOException {
        In in = new In();
        // read the input, solve, print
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
