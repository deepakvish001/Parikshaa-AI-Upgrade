import java.io.*;
import java.util.*;

public class Main {
    static long cut(long v, long phi) {
        return v < phi ? v : v % phi + phi;
    }

    // jobs[j] is {1, i, e, 0} or {2, l, r, x}. Return the answers of the type 2 jobs.
    static ArrayList<Long> runGears(long m, long[] gears, long[][] jobs) {
        // TODO: your code here
        return new ArrayList<>();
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
