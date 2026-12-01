import java.io.*;
import java.util.*;

public class Main {
    // marks[i] is the mark on copy i, nxt[i] the copy after it (0 = none); copies are 1..n.
    // Relink so every copy with marks < x comes first and the rest after, both in their old order.
    // Return the first copy of the new pile.
    static int partitionCopies(int[] marks, int[] nxt, int head, int x) {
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
