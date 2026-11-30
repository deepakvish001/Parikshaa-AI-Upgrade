import java.io.*;
import java.util.*;

public class Main {
    static long[] v;
    static int[] nx;

    // Return the total kms from runner i to the end of the chain (runner 0 means the race has ended).
    // The total can reach 10^14, so it is long.
    static long relayTotal(int i) {
        // TODO: your code here
        return 0;
    }

    static void solve() throws IOException {
        In in = new In();
        // read the input, solve, print
    }

    public static void main(String[] args) throws InterruptedException {
        // The recursion can be 100001 calls deep: run solve() in a thread with a 128 MB stack.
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
