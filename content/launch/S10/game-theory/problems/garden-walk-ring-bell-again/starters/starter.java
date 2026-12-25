import java.io.*;
import java.util.*;

public class Main {
    // bell has '0' or '1' for spot i + 1; path i goes from from[i] to to[i]. Return a string of W, L, D.
    static String judgeSpots(int n, String bell, int[] from, int[] to) {
        // TODO: your code here
        return "D".repeat(n);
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
