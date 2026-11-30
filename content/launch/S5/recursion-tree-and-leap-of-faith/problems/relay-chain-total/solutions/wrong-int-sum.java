import java.io.*;
import java.util.*;

public class Main {
    static int[] v;
    static int[] nx;

    // Wrong: every km value fits in an int, so the sum is kept in an int too. Three runners
    // with 10^9 km already pass 2147483647, and the total wraps around to a negative number.
    static int relayTotal(int i) {
        if (i == 0) return 0;
        return v[i] + relayTotal(nx[i]);
    }

    static void solve() throws IOException {
        In in = new In();
        int n = in.nextInt();
        v = new int[n + 1];
        nx = new int[n + 1];
        for (int i = 1; i <= n; i++) v[i] = in.nextInt();
        for (int i = 1; i <= n; i++) nx[i] = in.nextInt();
        System.out.println(relayTotal(1));
    }

    public static void main(String[] args) throws InterruptedException {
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
