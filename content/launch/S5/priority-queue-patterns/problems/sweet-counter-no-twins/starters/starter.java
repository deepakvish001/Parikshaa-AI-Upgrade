import java.io.*;
import java.util.*;

public class Main {
    // c[k] is the number of plates of kind k + 1. Return the row of kinds (numbers from 1) made by
    // the caterer's rule: at each spot, the kind with the most plates left that is not the kind
    // just placed, smaller number on a tie. Return null if no good row exists.
    // Suggested: a PriorityQueue of kinds ordered by plates left, then by kind number.
    static int[] arrangeRow(int[] c) {
        // TODO: your code here
        return null;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        // read the input, solve, print
    }
}

// Reads words and numbers fast. You only call in.next() / in.nextInt() / in.nextLong().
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
