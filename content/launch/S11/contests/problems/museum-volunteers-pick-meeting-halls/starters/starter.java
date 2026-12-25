import java.io.*;
import java.util.*;

public class Main {
    // up[i] is p_i for i = 2..n; groups holds the halls of each shift. Return {total, halls} per shift.
    static long[][] meetingHalls(int n, int[] up, int[][] groups) {
        // TODO: your code here
        return new long[groups.length][2];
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
