import java.io.*;
import java.util.*;

public class Main {
    // Return the smallest total cost of a roster in which every k nights in a row have at least one guard.
    // c[0] is the cost of night 1.
    // Suggested: best[i] = cost of night i + the smallest best among the k nights before it,
    // with an int[] deque (head and tail) of nights whose best rises from front to back.
    static long cheapestRoster(long[] c, int k) {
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
