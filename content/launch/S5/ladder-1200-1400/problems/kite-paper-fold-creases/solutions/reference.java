import java.io.*;
import java.util.*;

public class Main {
    static char letter;  // the crease found by the last call

    // The pattern after n folds has 2^n - 1 creases. Returns the number of V creases among the
    // first p and sets letter to the crease at position p. Depth <= n <= 60.
    static long crease(int n, long p) {
        if (n == 1) {
            letter = 'V';
            return 1;  // viz: base
        }
        long mid = 1L << (n - 1);  // the middle crease, always V
        if (p < mid) {
            // The left half is exactly the pattern after n - 1 folds.
            long cnt = crease(n - 1, p);
            return cnt;  // viz: left
        }
        if (p == mid) {
            letter = 'V';
            long cnt = (1L << (n - 2)) + 1;
            return cnt;  // viz: middle
        }
        // The right half mirrors the left half with V and M swapped: p mirrors q = 2^n - p.
        long q = (1L << n) - p;
        long sub = crease(n - 1, q);
        char c = letter;
        long pre = sub - (c == 'V' ? 1 : 0);
        long r = p - mid;
        letter = (c == 'V') ? 'M' : 'V';
        long cnt = 1 + r + pre;
        return cnt;  // viz: right
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < q; i++) {
            int n = in.nextInt();
            long p = in.nextLong();
            long cnt = crease(n, p);
            out.append(letter).append(' ').append(cnt).append('\n');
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
