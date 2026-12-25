import java.io.*;
import java.util.*;

public class Main {

    // c[1..n] codes, p[2..n] parents; question i is u[i], v[i], k[i]. Return the codes of every question.
    static List<List<Integer>> crowdedCodes(int n, int[] c, int[] p, int q, int[] u, int[] v, int[] k) {
        // TODO: your code here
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
