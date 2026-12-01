import java.io.*;
import java.util.*;

public class Main {
    // busy: every busy period {l, r} of every teacher, in one array; a teacher is busy during [l, r).
    // Return the free windows {a, b} inside [dayStart, dayEnd), in time order.
    static List<int[]> freeWindows(int dayStart, int dayEnd, int[][] busy) {
        // TODO: your code here
        return new ArrayList<>();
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
