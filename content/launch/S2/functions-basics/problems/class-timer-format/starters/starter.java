import java.io.*;
import java.util.*;

public class Main {
    // Print with out.print(...). Everything is sent at the end by out.flush().
    static PrintWriter out = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out)));

    // Print m minutes as H:MM on one line, for example 65 -> 1:05.
    // This function returns nothing.
    static void printTime(int m) {
        // TODO: your code here
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        while (t-- > 0) {
            int m = in.nextInt();
            printTime(m);
        }
        out.flush();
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
