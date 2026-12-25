import java.io.*;
import java.util.*;

public class Main {
    static int findRoot(int[] group, int x) {
        while (group[x] != x) x = group[x] = group[group[x]];
        return x;
    }

    // corridor i joins u[i] and v[i] and is open from l[i] to r[i]. Return the number of minutes.
    static int longestStay(int n, int[] u, int[] v, int[] l, int[] r) {
        // TODO: your code here
        return 0;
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
