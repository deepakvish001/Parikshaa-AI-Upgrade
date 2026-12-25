import java.io.*;
import java.util.*;

public class Main {
    static int[] nx, link, len, depth, jump;
    static int total = 1;

    static int extend(int last, int c) {
        // TODO: your code here
        return 0;
    }

    static int shared(int a, int b) {
        // TODO: your code here
        return 0;
    }

    static long[] countPhrases(String keys) {
        // TODO: your code here
        return new long[keys.length()];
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
