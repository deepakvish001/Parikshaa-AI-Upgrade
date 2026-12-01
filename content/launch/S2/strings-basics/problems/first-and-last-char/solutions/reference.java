import java.io.*;
import java.util.*;

public class Main {
    // The first character is always at index 0.
    static char firstChar(String s) {
        return s.charAt(0);
    }

    // The last character is at index length() - 1, not length().
    static char lastChar(String s) {
        return s.charAt(s.length() - 1);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            String s = in.next();
            int n = s.length();
            char first = firstChar(s);
            char last = lastChar(s);  // viz: ends
            out.append(first).append(' ').append(last).append(' ').append(n).append('\n');  // viz: print
        }
        System.out.print(out);
    }
}

// Reads input fast. You only call in.nextInt() / in.next().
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
