import java.io.*;
import java.util.*;

public class Main {
    static StringBuilder out = new StringBuilder();  // the rows of the staircase, top to bottom

    static void stairs(int n) {
        // Base case: a staircase with 0 steps has no rows.
        if (n == 0) return;  // viz: base
        // Leap of faith: stairs(n - 1) adds rows 1 .. n - 1. We add the row of n stars after it.
        stairs(n - 1);
        String row = "*".repeat(n);
        out.append(row).append('\n');  // viz: row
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
