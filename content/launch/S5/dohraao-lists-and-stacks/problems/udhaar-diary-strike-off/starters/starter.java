import java.io.*;
import java.util.*;

public class Main {
    static int[] kept;  // amounts left on the page, oldest first
    static int keptSize;

    // Return the number of strike-offs; fill kept[0..keptSize) with the amounts left on the page.
    // Sums of lines can pass 2^31: use long for them.
    static int strikeOff(int[] a) {
        // TODO: your code here
        kept = new int[a.length];
        keptSize = 0;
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
