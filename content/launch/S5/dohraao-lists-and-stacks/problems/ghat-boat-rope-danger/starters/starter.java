import java.io.*;
import java.util.*;

public class Main {
    // For every day d, return how many days after d the level is first MORE than a[d] + c,
    // or -1 if that never happens in the record. The whole call must be O(n log n) or faster.
    static int[] daysToDanger(int[] a, int c) {
        // TODO: your code here
        return new int[a.length];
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
