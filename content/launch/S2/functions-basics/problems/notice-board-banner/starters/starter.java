import java.io.*;
import java.util.*;

public class Main {
    // Print with out.print(...). Everything is sent at the end by out.flush().
    static PrintWriter out = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out)));

    // Print one row of w '#' characters.
    static void printFullRow(int w) {
        // TODO: your code here
    }

    // Print '#', then w - 2 dots, then '#'. If w is 1, print only one '#'.
    static void printHollowRow(int w) {
        // TODO: your code here
    }

    // Print the whole box: a full row on top, hollow rows in the middle,
    // and a full row at the bottom (only if h is 2 or more).
    static void printBox(int w, int h) {
        // TODO: your code here
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        while (t-- > 0) {
            int w = in.nextInt(), h = in.nextInt();
            printBox(w, h);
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
