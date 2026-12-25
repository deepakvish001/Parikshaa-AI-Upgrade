import java.io.*;
import java.util.*;

public class Main {
    // parent[i] is the parent of office i, for i = 2..n. Question k asks about (u[k], v[k]).
    static boolean[] officeInside(int n, int[] parent, int[] u, int[] v) {
        // TODO: your code here
        return new boolean[u.length];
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
