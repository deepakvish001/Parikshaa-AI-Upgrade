import java.io.*;
import java.util.*;

public class Main {
    static long fromA(long m, long p, long q, long a, long b) {
        // TODO: add helpers here if you need them
        return 0;
    }

    // Return "A 3" or "B 1": the line and the number.
    static String whoIsKth(long p, long q, long a, long b, long k) {
        // TODO: your code here
        return "A 0";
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
