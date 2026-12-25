import java.io.*;
import java.util.*;

public class Main {
    static int[] value;
    static long[] tree;
    static BitSet live;

    static void put(int i, int x) {
        int delta = x - value[i];
        value[i] = x;
        live.set(i, x != 0);
        for (int j = i; j < tree.length; j += j & -j) tree[j] += delta;
    }

    static long prefix(int i) {
        long total = 0;
        for (; i > 0; i &= i - 1) total += tree[i];
        return total;
    }

    // reading[0..n-1] are the meters of houses 1..n. ops[k] = {type, a, b}. Return the sums of type 3.
    static List<Long> wheelTotals(int n, int[] reading, int[][] ops) {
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
