import java.io.*;
import java.util.*;

public class Main {
    static int n, k;
    static List<List<Integer>> adj;  // adj.get(v): papers that clash with v

    // allowed[v]: bitmask of the free days of paper v (bit d - 1 for day d).
    // Return the day of every paper (days count from 1).
    static int[] planDays(int[] allowed) {
        // TODO: your code here
        return new int[n];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        // read the input, solve, print
        n = in.nextInt();
        k = in.nextInt();
        int m = in.nextInt();
        int[] allowed = new int[n];
        for (int v = 0; v < n; v++) {
            int c = in.nextInt();
            for (int t = 0; t < c; t++) allowed[v] |= 1 << (in.nextInt() - 1);
        }
        adj = new ArrayList<>();
        for (int v = 0; v < n; v++) adj.add(new ArrayList<>());
        for (int e = 0; e < m; e++) {
            int u = in.nextInt() - 1, v = in.nextInt() - 1;
            adj.get(u).add(v);
            adj.get(v).add(u);
        }
        int[] d = planDays(allowed);
        StringBuilder out = new StringBuilder();
        for (int v = 0; v < n; v++) out.append(d[v]).append(v + 1 < n ? ' ' : '\n');
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
