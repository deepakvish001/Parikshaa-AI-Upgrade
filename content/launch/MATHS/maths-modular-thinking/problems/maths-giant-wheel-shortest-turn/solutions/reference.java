import java.io.*;
import java.util.*;

public class Main {
    // Return the signed steps for each request.
    static long[] wheelTurns(long n, long[] requests) {
        long at = 0;
        long[] turns = new long[requests.length];
        for (int i = 0; i < requests.length; i++) {
            long seat = Math.floorMod(requests[i], n);
            long d = (seat - at + n) % n;
            if (d > n - d) d -= n;
            at = seat;
            turns[i] = d;  // viz: turn
        }
        return turns;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long n = in.nextLong();
        int m = in.nextInt();
        long[] requests = new long[m];
        for (int i = 0; i < m; i++) requests[i] = in.nextLong();
        StringBuilder out = new StringBuilder();
        for (long x : wheelTurns(n, requests)) out.append(x).append(' ');
        System.out.println(out.toString().trim());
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
