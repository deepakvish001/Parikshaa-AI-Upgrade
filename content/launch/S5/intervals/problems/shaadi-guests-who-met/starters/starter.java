import java.io.*;
import java.util.*;

public class Main {
    // a[i], b[i]: guest i is in the hall from minute a[i] until minute b[i].
    // Return {pairs, best guest, best count}: the number of pairs of guests who met, and the
    // guest (numbered from 1) who met the most others, with that count.
    static long[] meetings(int[] a, int[] b) {
        // TODO: your code here
        return new long[] {0, 0, 0};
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
