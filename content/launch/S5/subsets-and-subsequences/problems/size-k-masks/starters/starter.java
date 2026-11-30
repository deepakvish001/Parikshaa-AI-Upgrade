import java.io.*;
import java.util.*;

public class Main {
    // Return how many of the bits 0 .. n - 1 of mask are 1.
    static int countBits(int mask, int n) {
        // TODO: your code here
        return 0;
    }

    // Return the mask in decimal, then the name of every student whose bit is 1 (bit i = student i),
    // separated by spaces.
    static String teamLine(int mask, String[] names) {
        // TODO: your code here
        return "";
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
