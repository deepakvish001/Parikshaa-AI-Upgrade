import java.io.*;
import java.util.*;

public class Main {
    // parent[i] for landings 2..n. Night j: Aman a[j] -> b[j] from s[j], Bina c[j] -> d[j] from t[j]. Return q answers.
    static long[] meetTimes(int n, int[] parent, int q, int[] a, int[] b, int[] s, int[] c, int[] d, int[] t) {
        // TODO: your code here
        return new long[q];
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
