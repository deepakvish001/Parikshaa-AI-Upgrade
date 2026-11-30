import java.io.*;
import java.util.*;

public class Main {
    // One counter. A person starts at their arrival time or when the counter is
    // free, whichever is later, and finishes s minutes after starting.
    // Finish times can reach about 5 * 10^13, so every time is a long.
    static long[] finishTimes(long[] arrive, long s) {
        int n = arrive.length;
        long[] finish = new long[n];
        long free = 0;
        for (int i = 0; i < n; i++) {
            long start = Math.max(arrive[i], free);
            finish[i] = start + s;  // viz: serve
            free = finish[i];
        }
        return finish;
    }

    // The wait is the time in the queue before the counter starts on you.
    static long longestWait(long[] arrive, long[] finish, long s) {
        long best = 0;
        for (int i = 0; i < arrive.length; i++) {
            long wait = finish[i] - arrive[i] - s;
            if (wait > best) best = wait;
        }
        return best;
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
