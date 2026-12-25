import java.io.*;
import java.util.*;

public class Main {
    // names[i] and score[i] describe place i. Return one number per place.
    static int[] lettersNeeded(int k, String[] names, int[] score) {
        // TODO: your code here
        int[] none = new int[names.length];
        java.util.Arrays.fill(none, -1);
        return none;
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
