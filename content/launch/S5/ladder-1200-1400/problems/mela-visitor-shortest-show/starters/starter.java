import java.io.*;
import java.util.*;

public class Main {
    // Show i runs in every minute from l[i] to r[i], both included.
    // Return, for each time t in times (in the given order), the length r - l + 1 of the shortest show
    // running at minute t, or -1 if no show is running.
    static long[] shortestShows(long[] l, long[] r, long[] times) {
        // TODO: your code here
        return new long[times.length];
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
