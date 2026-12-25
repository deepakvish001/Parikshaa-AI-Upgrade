import java.io.*;
import java.util.*;

public class Main {

    // books[i] is {room, number}; moves[j] is {u, v, a, b}. Return {gap of u, gap of v} for every move.
    static int[][] widestGaps(int s, int[][] books, int[][] moves) {
        // TODO: your code here
        return new int[0][0];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        // read the input, solve, print
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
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
