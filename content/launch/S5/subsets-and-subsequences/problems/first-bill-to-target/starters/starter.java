import java.io.*;
import java.util.*;

public class Main {
    // Return true if the notes a[i..] can add to sum and reach exactly k (take note i before skipping it).
    // cur holds the 1-based indices taken so far; on true, leave the answer in cur.
    static boolean findFirst(int[] a, int i, int sum, int k, ArrayList<Integer> cur) {
        // TODO: your code here
        return false;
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
