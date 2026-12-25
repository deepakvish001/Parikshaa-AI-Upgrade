import java.io.*;
import java.util.*;

public class Main {
    // For each k: {first place, length} of entry k, or {-1, -1}.
    static int[][] lookUp(String s, long[] ks) {
        // TODO: your code here
        int[][] none = new int[ks.length][];
        java.util.Arrays.fill(none, new int[] {-1, -1});
        return none;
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
