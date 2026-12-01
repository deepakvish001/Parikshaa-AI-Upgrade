import java.io.*;
import java.util.*;

public class Main {
    // u[i]: urgency of the job at place i of the line (place 0 is the front).
    // Return an array: element i is the turn at which job i is printed (turns count from 1).
    static int[] printTurns(int[] u) {
        // TODO: your code here
        return new int[u.length];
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
