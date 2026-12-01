import java.io.*;
import java.util.*;

public class Main {
    // Seats 0..placed-1 are filled, friend `last` sits in seat placed-1 (-1: no one yet),
    // used[i] tells who is seated. Return how many ways there are to fill the other seats
    // so that every two neighbours differ in height by at most d.
    static long countSeatings(int[] h, int d, boolean[] used, int last, int placed) {
        // TODO: your code here
        return 0;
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
