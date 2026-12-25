import java.io.*;
import java.util.*;

public class Main {

    // commands[i - 1] = {l, r, v} of hour i, questions[j] = {l, r, a, b}. Return the answers.
    static long[] coalDug(int sections, int[][] commands, int[][] questions) {
        // TODO: your code here
        return new long[questions.length];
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
