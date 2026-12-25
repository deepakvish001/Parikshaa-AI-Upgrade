import java.io.*;
import java.util.*;

public class Main {
    // Return the smallest starting health.
    static long startHealth(long goal, long[] change) {
        long total = 0, lowest = 0;
        for (long c : change) {
            total += c;  // viz: room
            lowest = Math.min(lowest, total);
        }
        return Math.max(1 - lowest, goal - total);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long goal = in.nextLong();
        long[] change = new long[n];
        for (int i = 0; i < n; i++) change[i] = in.nextLong();
        System.out.println(startHealth(goal, change));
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
