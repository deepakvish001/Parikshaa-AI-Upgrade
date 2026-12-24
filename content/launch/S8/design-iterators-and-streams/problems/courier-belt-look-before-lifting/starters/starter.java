import java.io.*;
import java.util.*;

public class Main {
    static class Belt {
        int[] weights;
        int at = 0;
        Belt(int[] weights) { this.weights = weights; }
        boolean more() { return at < weights.length; }
        int take() { return weights[at++]; }
    }

    static class PeekingBelt {
        PeekingBelt(Belt belt) {}
        int peek() { return 0; }
        int next() { return 0; }
        boolean hasNext() { return false; }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        // read the input, solve, print
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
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
