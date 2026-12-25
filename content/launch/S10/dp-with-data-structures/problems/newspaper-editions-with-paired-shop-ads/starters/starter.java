import java.io.*;
import java.util.*;

public class Main {
    static int size;
    static int[] top, add;

    static void pull(int node) {
        for (node >>= 1; node > 0; node >>= 1) top[node] = Math.max(top[2 * node], top[2 * node + 1]) + add[node];
    }

    static void rangeAdd(int lo, int hi, int delta) {
        int l = lo + size, r = hi + size;
        int first = l, last = r - 1;
        for (; l < r; l >>= 1, r >>= 1) {
            if ((l & 1) == 1) { top[l] += delta; add[l] += delta; l++; }
            if ((r & 1) == 1) { --r; top[r] += delta; add[r] += delta; }
        }
        pull(first);
        pull(last);
    }

    static int maxPairs(int n, int[] a) {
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
