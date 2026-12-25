import java.io.*;
import java.util.*;

public class Main {
    static int[] tree;

    static void add(int i) {
        for (; i < tree.length; i += i & -i) tree[i]++;
    }

    static int below(int i) {
        int c = 0;
        for (i--; i > 0; i &= i - 1) c += tree[i];
        return c;
    }

    static int rankOf(long[] sorted, long v) {
        int low = 0, high = sorted.length;
        while (low < high) {
            int mid = (low + high) / 2;
            if (sorted[mid] < v) low = mid + 1;
            else high = mid;
        }
        return low + 1;
    }

    // a has the n balances. Return the number of moves, or -1.
    static java.math.BigInteger countMoves(int n, long[] a) {
        // TODO: your code here
        return java.math.BigInteger.ZERO;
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
