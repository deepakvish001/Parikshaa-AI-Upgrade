import java.io.*;
import java.util.*;

public class Main {
    // parent[v] is the upper village of v (v = 2..n). Query i is (from[i], to[i]).
    static int[] nextVillages(int n, int[] parent, int[] from, int[] to) {
        // TODO: your code here
        return new int[0];
    }

    public static void main(String[] args) throws IOException {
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
