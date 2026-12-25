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
        long total = 0;
        boolean allZero = true;
        for (long x : a) {
            total += x;
            if (x != 0) allZero = false;
        }
        if (total <= 0) return java.math.BigInteger.valueOf(allZero ? 0 : -1);
        long[] prefix = new long[n], q = new long[n], r = new long[n];
        long running = 0;
        for (int i = 0; i < n; i++) {
            running += a[i];
            prefix[i] = running;
            r[i] = Math.floorMod(running, total);
            q[i] = Math.floorDiv(running, total);
        }
        java.math.BigInteger moves = java.math.BigInteger.ZERO;
        long before = 0;
        java.util.Arrays.sort(q);
        for (int k = 0; k < n; k++) {
            moves = moves.add(java.math.BigInteger.valueOf(q[k] * k - before));
            before += q[k];
        }
        long[] values = prefix.clone();
        java.util.Arrays.sort(r);
        java.util.Arrays.sort(values);
        tree = new int[n + 1];
        long pairs = 0;
        for (int i = 0; i < n; i++) {
            int rank = rankOf(r, Math.floorMod(values[i], total));
            pairs += below(rank);  // viz: up
            add(rank);
        }
        tree = new int[n + 1];
        for (int i = 0; i < n; i++) {
            int rank = rankOf(values, prefix[i]);
            pairs -= below(rank);  // viz: order
            add(rank);
        }
        return moves.add(java.math.BigInteger.valueOf(pairs));
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        System.out.println(countMoves(n, a));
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
