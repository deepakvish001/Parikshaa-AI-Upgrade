import java.io.*;
import java.util.*;

public class Main {
    // kids.get(v) lists the juniors of person v in increasing order (index 0 is unused).
    // Return the people in the order they get the call, starting with 1.
    // Use your own stack, not recursion: the chain can be 10^5 people deep.
    static int[] callOrder(int n, List<List<Integer>> kids) {
        // TODO: your code here
        return new int[0];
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
