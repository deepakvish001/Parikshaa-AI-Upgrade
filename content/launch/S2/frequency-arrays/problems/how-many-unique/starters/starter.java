import java.io.*;
import java.util.*;

public class Main {
    static class UniqueCounts {
        int distinct;
        int once;

        UniqueCounts(int distinct, int once) {
            this.distinct = distinct;
            this.once = once;
        }
    }

    // Return how many different values are in a, and how many values appear exactly once.
    static UniqueCounts uniqueCounts(int[] a) {
        // TODO: your code here
        return new UniqueCounts(0, 0);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        UniqueCounts r = uniqueCounts(a);
        System.out.println(r.distinct + " " + r.once);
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
