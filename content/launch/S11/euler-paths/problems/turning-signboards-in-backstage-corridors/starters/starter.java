import java.io.*;
import java.util.*;

public class Main {
    // corridor i goes from door from[i] to door to[i], for i = 1..m. Return the corridor of each move in times.
    static int[] signboardWalk(int n, int[] from, int[] to, long[] times) {
        // TODO: your code here
        return new int[times.length];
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
