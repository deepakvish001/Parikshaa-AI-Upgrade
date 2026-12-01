import java.io.*;
import java.util.*;

public class Main {
    // Return a new String: s with every character x replaced by y.
    // A Java String can never change, so build a new one (for example from a char array).
    static String replaceChar(String s, char x, char y) {
        // TODO: your code here
        return s;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String s = in.next();
        char x = in.next().charAt(0);
        char y = in.next().charAt(0);
        System.out.println(replaceChar(s, x, y));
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
