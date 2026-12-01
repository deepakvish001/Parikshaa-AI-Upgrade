import java.io.*;
import java.util.*;

public class Main {
    // d holds the digits. Change d into the next arrangement in dictionary order and
    // return true, or return false (d unchanged) if d is already the largest.
    static boolean nextPerm(char[] d) {
        // TODO: your code here
        return false;
    }

    // The smallest number bigger than n with the same digits, or -1.
    static long nextBigger(long n) {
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
