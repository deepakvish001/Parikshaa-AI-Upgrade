import java.io.*;
import java.util.*;

public class Main {
    // Door i+1 joins doors[i][0] and doors[i][1] and is bricked on day i+1 if i+1 <= d.
    static int[] partDays(int n, int d, int[][] doors, int[][] pairs) {
        // TODO: your code here
        return new int[pairs.length];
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
