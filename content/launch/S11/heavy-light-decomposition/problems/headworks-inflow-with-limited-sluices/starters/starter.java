import java.io.*;
import java.util.*;

public class Main {

    // parent[v] for v = 2..n, spring and cap for v = 1..n. Each query is {1, v, x}, {2, v, x} or {3, v, 0}.
    static List<Long> sluiceOutflow(int n, int[] parent, long[] spring, long[] cap, long[][] queries) {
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
