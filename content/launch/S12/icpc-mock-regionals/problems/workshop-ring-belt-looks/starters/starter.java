import java.io.*;
import java.util.*;

public class Main {
    static long start, step, n;

    static int at(long s) {
        return (int) (((start + step * s) % n + n) % n);
    }

    // commands[i] = {kind, x, y}. Add every look to seen; return the final belt.
    static int[] runBelt(int[] belt, int[][] commands, StringBuilder seen) {
        // TODO: your code here
        return belt;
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
