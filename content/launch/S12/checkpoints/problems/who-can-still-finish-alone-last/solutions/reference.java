import java.io.*;
import java.util.*;

public class Main {
    static int possibleLast(int n, long u, long[] v) {
        long[] order = v.clone();
        Arrays.sort(order);
        int total = 0, k = 0;
        long prefix = 0;
        for (int i = 0; i < n; i++) {
            long x = order[i];
            while (k < n && order[k] <= x) {
                prefix += order[k];  // viz: take
                k++;
            }
            if (k * (x + 1) - prefix - 1 <= u) total++;  // viz: test
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long u = in.nextLong();
        long[] v = new long[n];
        for (int i = 0; i < n; i++) v[i] = in.nextLong();
        System.out.println(possibleLast(n, u, v));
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
