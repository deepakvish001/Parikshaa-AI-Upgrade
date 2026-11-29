import java.io.*;
import java.util.*;

public class Main {
    // Return the ASCII code of the character c.
    static int codeOf(char c) {
        // TODO: your code here
        return 0;
    }

    // Return 1..26 if c is a letter ('a' or 'A' is 1), else 0.
    static int alphabetPosition(char c) {
        // TODO: your code here
        return 0;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            char c = in.next().charAt(0);
            int code = codeOf(c);
            int pos = alphabetPosition(c);
            String shown = pos > 0 ? String.valueOf(pos) : "-";
            out.append(code).append(' ').append(shown);
            out.append('\n');
        }
        System.out.print(out);
    }
}

// Reads input fast. You only call in.next() (one word), in.nextInt() or in.nextLong().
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
