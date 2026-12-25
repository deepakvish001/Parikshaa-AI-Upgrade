import java.io.*;
import java.util.*;

public class Main {
    static int[] length;
    static boolean[] present;
    static int best;

    static void add(int x) {
        if (present[x]) return;
        present[x] = true;
        int left = length[x - 1], right = length[x + 1], joined = left + right + 1;
        length[x] = length[x - left] = length[x + right] = joined;  // viz: join
        best = Math.max(best, joined);
    }

    // parent[i] and design[i] are for weaver i, 1..n. Return the n answers in order.
    static int[] longestRuns(int n, int[] parent, int[] design) {
        // TODO: your code here
        return new int[0];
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
