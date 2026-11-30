import java.io.*;
import java.util.*;

public class Main {
    // Return the whole staircase as one string: n rows, row i has i '#' at the right end
    // of a width of n, with spaces on the left and no spaces after the last '#'.
    // End every row with '\n'.
    static String staircase(int n) {
        // TODO: your code here
        return "";
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        System.out.print(staircase(n));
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
