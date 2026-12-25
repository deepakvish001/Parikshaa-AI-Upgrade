import java.io.*;
import java.util.*;

public class Main {
    // p holds the pages of book 0, copies[j - 1] = {f, x, v} of book j. Return the book numbers in order.
    static int[] shelfOrder(int[] p, int[][] copies) {
        // TODO: your code here
        return new int[copies.length + 1];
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
