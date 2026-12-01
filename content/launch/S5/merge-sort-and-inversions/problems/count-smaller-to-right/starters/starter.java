import java.io.*;
import java.util.*;

public class Main {
    // Sort idx[lo..hi] by score a[idx[k]] with merge sort (tmp is the buffer), and add to cnt[s], for each
    // student s in this part, how many students to the right of s inside this part have a smaller score.
    static void countSmaller(int[] a, int[] idx, int[] tmp, int[] cnt, int lo, int hi) {
        // TODO: your code here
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
