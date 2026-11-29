import java.io.*;
import java.util.*;

public class Main {
    // Wrong: keeps both sums in int. From n = 46341 on, n * (n + 1) passes 2^31 - 1 and
    // wraps around before the division by 2, so the answer comes out as a wrong number.
    static int findMissing(int n, int[] tickets) {
        int expected = n * (n + 1) / 2;
        int total = 0;
        for (int i = 0; i < tickets.length; i++) total += tickets[i];
        return expected - total;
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
