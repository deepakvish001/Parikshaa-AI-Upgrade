import java.io.*;
import java.util.*;

public class Main {
    // nxt[i] is the student behind student i (0 = none); students are 1..n.
    // Relink so the students at places 1, 3, 5, ... come first, then places 2, 4, 6, ...,
    // each group in its old order. Return the first student of the new line.
    static int regroup(int[] nxt, int head) {
        // TODO: your code here
        return head;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        // read the input, solve, print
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
