import java.io.*;
import java.util.*;

public class Main {
    // helper code, if you need it

    // height[1..n], paths[i] is {u, v, len}. Return {summit height, length} or {-1, -1}.
    static long[] bestView(int n, int[] height, int[][] paths, long limit) {
        // TODO: your code here
        return new long[] {-1, -1};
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
