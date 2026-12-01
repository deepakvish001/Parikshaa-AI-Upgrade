import java.io.*;
import java.util.*;

public class Main {
    // Guard gs[k] is on duty from minute ls[k] until minute rs[k]. Return {total time with
    // exactly one guard on duty, the guard with the most such time (smallest number on a tie,
    // -1 if nobody), that time, the longest unbroken stretch of one guard alone}.
    static long[] soloDuty(int[] gs, int[] ls, int[] rs) {
        // TODO: your code here
        return new long[] {0, 0, 0, 0};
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
