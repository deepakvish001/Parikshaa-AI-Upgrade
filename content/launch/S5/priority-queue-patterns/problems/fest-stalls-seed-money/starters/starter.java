import java.io.*;
import java.util.*;

public class Main {
    // Anaya starts with w rupees. Stall i can be started only if she has at least c[i] rupees in
    // hand (the money is shown, not spent), and running it adds p[i] rupees. She runs at most k
    // stalls, one after another, each at most once. Return the most money she can end with (a long).
    // Suggested: sort by c, and a PriorityQueue (largest first) of the profits of the stalls she can start.
    static long bestMoney(long[] c, long[] p, int k, long w) {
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
