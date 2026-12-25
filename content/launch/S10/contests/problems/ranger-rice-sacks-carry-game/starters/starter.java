import java.io.*;
import java.util.*;

public class Main {
    // parent[i] for camps i = 2..n, sacks[i] for camps 1..n; event i is kind[i], who[i], x[i]. Return one letter per game.
    static String sackGame(int n, int[] parent, int[] sacks, int k, int[] kind, int[] who, int[] x) {
        // TODO: your code here
        return "";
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
