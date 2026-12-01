import java.io.*;
import java.util.*;

public class Main {
    // Return the first character of the word s.
    static char firstChar(String s) {
        // TODO: your code here
        return '?';
    }

    // Return the last character of the word s.
    static char lastChar(String s) {
        // TODO: your code here
        return '?';
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            String s = in.next();
            out.append(firstChar(s)).append(' ').append(lastChar(s)).append(' ').append(s.length()).append('\n');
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
