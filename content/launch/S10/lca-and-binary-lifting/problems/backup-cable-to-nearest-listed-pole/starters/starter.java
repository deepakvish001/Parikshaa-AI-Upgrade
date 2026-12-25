import java.io.*;
import java.util.*;

public class Main {

    // parent[i], length[i] belong to the line above pole i (i = 2..n). Return one total per list of poles.
    static long[] backupCable(int n, int[] parent, int[] length, int[][] lists) {
        // TODO: your code here
        return new long[lists.length];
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
