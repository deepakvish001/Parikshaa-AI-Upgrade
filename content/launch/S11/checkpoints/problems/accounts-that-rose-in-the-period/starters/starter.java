import java.io.*;
import java.util.*;

public class Main {
    // account[i], balance[i] for i = 1..n; ql[k], qr[k] are the periods. Return one count for each.
    static int[] risenAccounts(int n, int[] account, int[] balance, int[] ql, int[] qr) {
        // TODO: your code here
        return new int[ql.length];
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
