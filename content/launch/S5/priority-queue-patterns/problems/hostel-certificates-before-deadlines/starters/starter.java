import java.io.*;
import java.util.*;

public class Main {
    // Course i takes dur[i] days and must be finished by the end of day due[i].
    // Courses are done one after another, starting on day 1, each at most once.
    // Return {most courses, fewest total days among the plans with that many courses}.
    static long[] bestPlan(long[] dur, long[] due) {
        // TODO: your code here
        return new long[] {0, 0};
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
