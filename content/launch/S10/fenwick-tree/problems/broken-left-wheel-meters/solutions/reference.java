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
        value = new int[n + 1];
        tree = new long[n + 1];
        live = new BitSet(n + 1);
        for (int i = 1; i <= n; i++) put(i, reading[i - 1]);
        List<Long> out = new ArrayList<>();
        for (int[] op : ops) {
            if (op[0] == 1) {
                for (int i = live.nextSetBit(op[1]); i >= 0 && i <= op[2]; i = live.nextSetBit(i + 1)) {
                    int p = 1;
                    while (p <= value[i] / 10) p *= 10;
                    put(i, value[i] % p);  // viz: drop
                }
            } else if (op[0] == 2) {
                put(op[1], op[2]);
            } else {
                out.add(prefix(op[2]) - prefix(op[1] - 1));  // viz: ask
            }
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] reading = new int[n];
        for (int i = 0; i < n; i++) reading[i] = in.nextInt();
        int[][] ops = new int[q][3];
        for (int[] op : ops) for (int k = 0; k < 3; k++) op[k] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (long x : wheelTotals(n, reading, ops)) out.append(x).append(' ');
        System.out.println(out.toString().trim());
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
