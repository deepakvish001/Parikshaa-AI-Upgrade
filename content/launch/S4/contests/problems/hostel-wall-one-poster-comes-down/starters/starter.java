import java.io.*;
import java.util.*;

public class Main {
    // posters[i] is {r1, c1, r2, c2}, rows and columns from 1. Return {bare, number}.
    static int[] removeOne(int R, int C, int[][] posters) {
        // TODO: your code here
        return new int[] {0, 1};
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
