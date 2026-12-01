import java.io.*;
import java.util.*;

public class Main {
    // Return the merged line as labels like "A1", "B2" (queue + 1-based place), shortest first.
    // On equal heights the student from queue A goes first.
    static String[] mergeQueues(int[] a, int[] b) {
        // TODO: your code here
        return new String[0];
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
