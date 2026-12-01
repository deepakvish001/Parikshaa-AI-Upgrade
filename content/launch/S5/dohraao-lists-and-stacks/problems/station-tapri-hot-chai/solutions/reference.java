import java.io.*;
import java.util.*;

public class Main {
    // The glasses wait in a queue in an array: glasses[head..tail-1] are still on the tray,
    // the oldest at index head. A glass made at minute g is hot at minute t when t - g <= h.
    static long[] glasses;
    static int head = 0, tail = 0;
    static long h = 0;

    static void glassReady(long t) {
        glasses[tail++] = t;  // viz: ready
    }

    static long serveCustomer(long t) {
        // Throw away cold glasses from the front. A glass that is cold now stays cold for ever,
        // because the minutes only go up, so each glass is thrown away at most once.
        while (head < tail && t - glasses[head] > h) {
            long cold = glasses[head];
            head++;  // viz: throw
        }
        long got;
        if (head == tail) {
            got = -1;  // no hot glass on the tray
        } else {
            got = glasses[head];  // the oldest glass that is still hot
            head++;
        }
        return got;  // viz: serve
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        h = in.nextLong();
        glasses = new long[n];
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            String kind = in.next();
            long t = in.nextLong();
            if (kind.equals("G")) glassReady(t);
            else out.append(serveCustomer(t)).append('\n');
        }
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
