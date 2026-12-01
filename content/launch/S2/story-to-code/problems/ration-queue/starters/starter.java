import java.io.*;
import java.util.*;

public class Main {
    // Return the time each person leaves the counter, in queue order.
    static long[] finishTimes(long[] arrive, long s) {
        int n = arrive.length;
        long[] finish = new long[n];
        // TODO: your code here
        return finish;
    }

    // Return the longest time anyone stood in the queue before being served.
    static long longestWait(long[] arrive, long[] finish, long s) {
        // TODO: your code here
        return 0;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long s = in.nextLong();
        long[] arrive = new long[n];
        for (int i = 0; i < n; i++) arrive[i] = in.nextLong();
        long[] finish = finishTimes(arrive, s);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            if (i > 0) out.append(' ');
            out.append(finish[i]);
        }
        out.append('\n').append(longestWait(arrive, finish, s)).append('\n');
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
