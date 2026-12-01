import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        long k = in.nextLong();
        long[] p = new long[n], d = new long[m];
        for (int i = 0; i < n; i++) p[i] = in.nextLong();
        for (int j = 0; j < m; j++) d[j] = in.nextLong();
        // TODO: print the price of the k-th cheapest combo and how many combos cost exactly that
        System.out.println("0 0");
    }
}

// Reads tokens fast. You only call in.next() / in.nextInt() / in.nextLong().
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
