import java.io.*;
import java.util.*;

public class Main {
    // floor holds r strings of 0 and 1. Return {lampsOn, row, column}.
    static int[] spotWalk(int r, int c, String[] floor, int sr, int sc, String way, int t) {
        // TODO: your code here
        return new int[] {0, 0, 0};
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
