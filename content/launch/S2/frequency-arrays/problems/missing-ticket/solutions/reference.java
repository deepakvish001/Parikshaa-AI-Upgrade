import java.io.*;
import java.util.*;

public class Main {
    // 1 + 2 + ... + n = n(n + 1) / 2. Take away the tickets we have: what is left is the
    // lost one. Both sums can pass 2^31 - 1, so they are long.
    static long findMissing(int n, int[] tickets) {
        long expected = (long) n * (n + 1) / 2;
        long total = 0;
        for (int i = 0; i < tickets.length; i++) {
            total += tickets[i];  // viz: add
        }
        long missing = expected - total;  // viz: result
        return missing;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] tickets = new int[n - 1];
        for (int i = 0; i < n - 1; i++) tickets[i] = in.nextInt();
        System.out.println(findMissing(n, tickets));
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
