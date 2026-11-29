import java.io.*;
import java.util.*;

public class Main {
    // Return the i-th character of s as a string, counting from 1,
    // or "OUT" if there is no i-th character.
    static String nthChar(String s, int i) {
        // TODO: your code here
        return "";
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String s = in.next();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            int i = in.nextInt();
            out.append(nthChar(s, i)).append('\n');
        }
        System.out.print(out);
    }
}

// Reads input fast. You only call in.next() / in.nextInt().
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
