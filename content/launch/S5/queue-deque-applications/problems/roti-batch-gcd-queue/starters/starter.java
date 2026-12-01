import java.io.*;
import java.util.*;

public class Main {
    // Suggested state: a queue made of two stacks on arrays of size q.
    // in-stack: inV[0..inTop-1] and inG (gcd of everything on it);
    // out-stack: outV[0..outTop-1] and outG (outG[i] = gcd of outV[0..i]).
    static long[] inV, outV, outG;
    static int inTop = 0, outTop = 0;
    static long inG = 0;

    // A batch of x rotis joins the back of the line.
    static void pushBatch(long x) {
        // TODO: your code here
    }

    // Remove the oldest batch and return its size, or -1 if the line is empty.
    static long popBatch() {
        // TODO: your code here
        return -1;
    }

    // Return the gcd of all batches in the line, or 0 if the line is empty.
    static long lineGcd() {
        // TODO: your code here
        return 0;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        // read the input, solve, print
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
