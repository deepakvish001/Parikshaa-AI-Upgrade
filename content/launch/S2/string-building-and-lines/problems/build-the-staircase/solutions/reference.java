import java.io.*;
import java.util.*;

public class Main {
    // Row i (1..n) is n - i spaces and then i '#'.
    static String staircase(int n) {
        StringBuilder out = new StringBuilder();
        for (int i = 1; i <= n; i++) {
            int gap = n - i;  // viz: gap
            StringBuilder row = new StringBuilder();
            for (int k = 0; k < gap; k++) row.append(' ');
            for (int k = 0; k < i; k++) row.append('#');  // viz: row
            out.append(row).append('\n');
        }
        return out.toString();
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
