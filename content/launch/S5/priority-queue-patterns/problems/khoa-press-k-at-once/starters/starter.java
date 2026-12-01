import java.io.*;
import java.util.*;

public class Main {
    // Return the smallest total effort to press all lumps w into one block. A press takes
    // between 2 and k lumps and costs their total weight. One lump alone costs 0. The total needs a long.
    // Suggested: a PriorityQueue<Long>, and think about how many lumps the FIRST press should take.
    static long minPressCost(long[] w, int k) {
        // TODO: your code here
        return 0;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        // read the input, solve, print
    }
}

// Reads words and numbers fast. You only call in.next() / in.nextInt() / in.nextLong().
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
