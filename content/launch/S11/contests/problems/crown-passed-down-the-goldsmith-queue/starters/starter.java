import java.io.*;
import java.util.*;

public class Main {

    // smith[i] = {s, r, d, v} in queue order. Return {total, best routes modulo 1000000007, goldsmiths in all of them}.
    static long[] bestCrown(int n, int[][] smith) {
        // TODO: your code here
        return new long[] {0, 0, 0};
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
