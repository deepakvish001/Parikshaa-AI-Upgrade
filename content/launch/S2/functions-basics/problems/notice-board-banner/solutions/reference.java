import java.io.*;
import java.util.*;

public class Main {
    static PrintWriter out = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out)));

    // One row of w '#' characters.
    static void printFullRow(int w) {
        for (int i = 0; i < w; i++) out.print('#');
        out.print('\n');
    }

    // A wall '#', then w - 2 dots, then a wall '#'. A box 1 wide has only one '#'.
    static void printHollowRow(int w) {
        if (w == 1) {
            out.print("#\n");
            return;
        }
        out.print('#');
        for (int i = 0; i < w - 2; i++) out.print('.');
        out.print("#\n");
    }

    static void printBox(int w, int h) {
        printFullRow(w);  // viz: top
        for (int row = 2; row < h; row++) {
            printHollowRow(w);  // viz: middle
        }
        if (h >= 2) {
            printFullRow(w);  // viz: bottom
        }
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
