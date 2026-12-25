import java.io.*;
import java.util.*;

public class Main {
    // path i goes from u[i] to v[i]. Return the turns of every round (odd: Asha wins).
    static int[] judgeRounds(int n, int[] u, int[] v, int[][] rounds) {
        // TODO: your code here
        return new int[rounds.length];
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
