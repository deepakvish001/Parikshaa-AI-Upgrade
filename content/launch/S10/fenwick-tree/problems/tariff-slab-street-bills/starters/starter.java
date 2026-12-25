import java.io.*;
import java.util.*;

public class Main {
    static void add(long[] tree, int at, long value) {
        for (; at < tree.length; at += at & -at) tree[at] += value;
    }

    static long bill(long[] times, long[] less, long[] cost, int i) {
        long a = 0, b = 0;
        for (int at = i; at > 0; at -= at & -at) {
            a += times[at];
            b += less[at];
        }
        return a * cost[i] - b;
    }

    // ops[k] is {1, l, r, x} or {2, l, r, 0}. Return the answers of the type 2 messages.
    static List<Long> streetBills(int n, int[] rate, int[][] ops) {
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
