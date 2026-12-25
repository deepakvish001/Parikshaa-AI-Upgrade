import java.io.*;
import java.util.*;

public class Main {
    // Arrays are indexed 1..n. parent[i] and dist[i] matter for i >= 2.
    // Returns {total van distance, boxes left outside depot 1}.
    static long[] moveReturns(int n, long k, int[] parent, int[] dist, long[] have, long[] room) {
        // TODO: your code here
        return new long[] {0, 0};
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
