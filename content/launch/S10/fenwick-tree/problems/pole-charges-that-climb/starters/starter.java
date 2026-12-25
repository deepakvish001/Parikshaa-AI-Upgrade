import java.io.*;
import java.util.*;

public class Main {
    static void add(long[] tree, int at, long value) {
        for (; at < tree.length; at += at & -at) tree[at] += value;
    }

    // ops[k] is {1, l, r, a, d} or {2, i, 0, 0, 0}. Return the answers of the type 2 messages.
    static List<Long> poleCharges(int n, int[][] ops) {
        // TODO: your code here
        return new ArrayList<>();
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
