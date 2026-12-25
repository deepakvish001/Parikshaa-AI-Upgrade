import java.io.*;
import java.util.*;

public class Main {
    // maker[i] is the company of signal i + 1; a ride is {l, r, a, b}. Return the answers in order.
    static int[] signalsChecked(int n, int[] maker, int[][] rides) {
        // TODO: your code here
        return new int[rides.length];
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
