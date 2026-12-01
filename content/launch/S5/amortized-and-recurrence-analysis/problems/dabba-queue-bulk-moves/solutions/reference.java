import java.io.*;
import java.util.*;

public class Main {
    // Crate A holds a dabbas (newest on top), crate B holds b dabbas (oldest on top).
    // Dabbas are numbered 1, 2, 3, ... in arrival order, so the oldest one waiting is gone + 1.
    // All counts can pass 2^31 (up to 5 * 10^13), so they are long.
    static long a = 0, b = 0, gone = 0, moves = 0;

    // Crate B is empty: every dabba of crate A is carried over, one move each.
    static void carryAll() {
        moves += a;
        b += a;
        a = 0;  // viz: move
    }

    static void addDabbas(long k) {
        a += k;  // viz: add
    }

    // k oldest dabbas leave, one by one.
    static void removeDabbas(long k) {
        gone += k;
        if (b < k) {
            k -= b;  // the b dabbas in crate B leave without any move
            b = 0;
            carryAll();  // the next one finds B empty: carry everything, once
        }
        b -= k;  // viz: take
    }

    // Return the number of the oldest dabba (carrying first if B is empty), or -1 if there is none.
    static long peekOldest() {
        if (a + b == 0) return -1;
        if (b == 0) carryAll();
        long oldest = gone + 1;  // viz: ask
        return oldest;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        long best = 0;
        for (int i = 0; i < q; i++) {
            String op = in.next();
            long before = moves;
            if (op.equals("+")) {
                addDabbas(in.nextLong());
            } else if (op.equals("-")) {
                removeDabbas(in.nextLong());
            } else {
                long x = peekOldest();
                out.append(x == -1 ? "EMPTY" : String.valueOf(x)).append('\n');
            }
            best = Math.max(best, moves - before);
        }
        out.append(moves).append(' ').append(best).append('\n');
        System.out.print(out);
    }
}

// Reads words and numbers fast. You only call in.next() / in.nextInt() / in.nextLong().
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
