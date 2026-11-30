import java.io.*;
import java.util.*;

public class Main {
    static long[] v;
    static int[] nx;

    static long relayTotal(int i) {
        // Base case: runner 0 does not exist; the race has ended, so nothing is left to add.
        if (i == 0) return 0;  // viz: base
        long here = v[i];
        // Leap of faith: relayTotal(nx[i]) is the total from the next runner to the end.
        long rest = relayTotal(nx[i]);
        long total = here + rest;  // viz: combine
        return total;
    }

    static void solve() throws IOException {
        In in = new In();
        int n = in.nextInt();
        v = new long[n + 1];
        nx = new int[n + 1];
        for (int i = 1; i <= n; i++) v[i] = in.nextLong();
        for (int i = 1; i <= n; i++) nx[i] = in.nextInt();
        System.out.println(relayTotal(1));
    }

    public static void main(String[] args) throws InterruptedException {
        // The recursion can be 100001 calls deep. Many judges give Java only a small stack
        // (about 10^4 frames), so we run solve() in a new thread with a 128 MB stack (1 << 27 bytes).
        Thread worker = new Thread(null, () -> {
            try {
                solve();
            } catch (IOException e) {
                throw new UncheckedIOException(e);
            }
        }, "main", 1 << 27);
        worker.start();
        worker.join();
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
