import java.io.*;
import java.util.*;

public class Main {
    // A queue made of two stacks. New batches go on the in-stack; the oldest batch is on top of the out-stack.
    // inG = gcd of everything on the in-stack (0 when it is empty).
    // outG[i] = gcd of outV[0..i], the out-stack from its bottom up to position i.
    static long[] inV, outV, outG;
    static int inTop = 0, outTop = 0;
    static long inG = 0;

    static long gcdOf(long a, long b) {
        while (b != 0) {
            long r = a % b;
            a = b;
            b = r;
        }
        return a;
    }

    static void pushBatch(long x) {
        inV[inTop++] = x;
        inG = gcdOf(inG, x);
    }

    static long popBatch() {
        // Return the oldest batch and remove it, or -1 if the line is empty.
        {
            // Mistake: moves the in-stack on every pop, even when the out-stack still has batches,
            // so newer batches land on top of older ones and come out first.
            while (inTop > 0) {
                long x = inV[--inTop];
                long g = gcdOf(outTop == 0 ? 0 : outG[outTop - 1], x);
                outV[outTop] = x;
                outG[outTop++] = g;
            }
            inG = 0;
        }
        if (outTop == 0) return -1;
        long x = outV[--outTop];
        return x;
    }

    static long lineGcd() {
        // gcd of the whole line = gcd(gcd of the in-stack, gcd of the out-stack); an empty line gives 0.
        long g = gcdOf(inG, outTop == 0 ? 0 : outG[outTop - 1]);
        return g;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        inV = new long[q];
        outV = new long[q];
        outG = new long[q];
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String op = in.next();
            if (op.equals("+")) {
                pushBatch(in.nextLong());
            } else if (op.equals("-")) {
                long x = popBatch();
                out.append(x == -1 ? "EMPTY" : String.valueOf(x)).append('\n');
            } else {
                out.append(lineGcd()).append('\n');
            }
        }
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
