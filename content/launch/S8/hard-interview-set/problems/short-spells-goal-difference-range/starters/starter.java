import java.io.*;
import java.util.*;

public class Main {
    static int firstAtLeast(long[] v, int size, long x) {
        int lo = 0, hi = size;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (v[mid] < x) lo = mid + 1; else hi = mid;
        }
        return lo;
    }

    static int below(int[] tree, int at) {
        int total = 0;
        for (; at > 0; at &= at - 1) total += tree[at];
        return total;
    }

    static long countSpells(int[] d, int K, long L, long R) {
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
