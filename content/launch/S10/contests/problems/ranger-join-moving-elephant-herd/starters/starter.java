import java.io.*;
import java.util.*;

public class Main {
    static int[] depth, head, up;

    static int dist(int u, int v) {
        // TODO: your code here
        return 0;
    }

    // parent[i] is the camp that camp i is joined to, for i = 2..n. Each query is {a, b, c}.
    static int[] firstMeeting(int n, int[] parent, int[][] queries) {
        // TODO: your code here
        return new int[0];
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
