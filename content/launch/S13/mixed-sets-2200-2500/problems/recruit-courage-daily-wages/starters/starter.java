import java.io.*;
import java.util.*;

public class Main {

    // aim and step are 0-indexed; question j is about the days l[j] to r[j], from 1. Return the answers.
    static long[] totalWages(int[] aim, int[] step, int[] l, int[] r) {
        // TODO: your code here
        return new long[l.length];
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
