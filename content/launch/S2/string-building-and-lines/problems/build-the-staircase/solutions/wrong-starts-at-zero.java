import java.io.*;
import java.util.*;

public class Main {
    // Wrong: counts the rows from i = 0 to n - 1, so the first row has no '#' at all
    // and the last row has only n - 1 of them.
    static String staircase(int n) {
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            for (int k = 0; k < n - i; k++) out.append(' ');
            for (int k = 0; k < i; k++) out.append('#');
            out.append('\n');
        }
        return out.toString();
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        System.out.print(staircase(in.nextInt()));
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
