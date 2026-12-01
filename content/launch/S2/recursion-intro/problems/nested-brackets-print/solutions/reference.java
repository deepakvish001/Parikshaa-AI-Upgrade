import java.io.*;
import java.util.*;

public class Main {
    static String brackets(int d) {
        // Base case: depth 0 is the empty string, no brackets at all.
        if (d == 0) return "";  // viz: base
        // Leap of faith: brackets(d - 1) is d - 1 nested pairs. Wrap it in one more pair.
        String inner = brackets(d - 1);
        String s = "(" + inner + ")";  // viz: wrap
        return s;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int d = in.nextInt();
            out.append(brackets(d)).append('\n');
        }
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
