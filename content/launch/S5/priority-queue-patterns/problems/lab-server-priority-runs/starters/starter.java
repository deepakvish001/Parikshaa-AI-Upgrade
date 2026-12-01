import java.io.*;
import java.util.*;

public class Main {
    static long wait;

    // Job i arrives at a[i], runs for d[i] and has priority p[i] (bigger is more urgent).
    // Return the run order as ids from 1, and put the total waiting time (a long) into wait.
    // When the server is free it runs the waiting job with the highest priority, then the earliest
    // arrival, then the smallest id; if nobody is waiting it sits idle until the next arrival.
    // Suggested: sort by arrival, and a PriorityQueue of the jobs that have arrived.
    static int[] runOrder(long[] a, long[] d, int[] p) {
        // TODO: your code here
        wait = 0;
        return new int[0];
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
