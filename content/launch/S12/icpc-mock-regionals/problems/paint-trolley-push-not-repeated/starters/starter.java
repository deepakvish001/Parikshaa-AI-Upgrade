import java.io.*;
import java.util.*;

public class Main {
    static long first, other;
    static int source;

    static void offer(long value, int j) {
        if (value > first) {
            if (j != source) other = first;
            first = value;
            source = j;
        } else if (j != source && value > other) {
            other = value;
        }
    }

    // a[1..n] are the points, a[0] is unused. Return the first mover's lead.
    static long bestLead(int n, int k, long[] a) {
        // TODO: your code here
        return 0;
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
