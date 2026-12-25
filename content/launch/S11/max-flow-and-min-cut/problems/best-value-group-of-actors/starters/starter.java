import java.io.*;
import java.util.*;

public class Main {
    static long p, q;

    // fee[i] belongs to actor i + 1; pairs holds {u, v, w}. Set p and q and return the actors.
    static List<Integer> bestGroup(int n, int[] fee, int[][] pairs) {
        // TODO: your code here
        p = 0;
        q = 1;
        return new ArrayList<>();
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
