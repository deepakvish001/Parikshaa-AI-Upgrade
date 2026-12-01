import java.io.*;
import java.util.*;

public class Main {
    static StringBuilder out = new StringBuilder();  // add each row (n stars and '\n') here, top to bottom

    // Add the rows 1 .. n to out. Use recursion: first stairs(n - 1), then the row of n stars.
    // Do not forget the base case.
    static void stairs(int n) {
        // TODO: your code here
        return;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        stairs(n);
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
