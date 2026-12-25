import java.io.*;
import java.util.*;

public class Main {
    static int[] up;
    static boolean[] open;

    static int root(int x) {
        while (up[x] != x) x = up[x] = up[up[x]];
        return x;
    }

    static void join(int a, int b) {
        up[a] = b;
        open[b] |= open[a];
    }

    // Bridge e joins u[e] and v[e] with colour c[e]. Return one array per round: start, then bridge numbers from 1.
    static List<int[]> nightRounds(int n, int[] u, int[] v, char[] c) {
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
