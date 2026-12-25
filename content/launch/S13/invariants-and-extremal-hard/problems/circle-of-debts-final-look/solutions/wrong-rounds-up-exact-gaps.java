import java.io.*;
import java.util.*;

public class Main {
    static long moves;

    // the number of pairs i < j with values[i] < values[j]
    static long risingPairs(long[] values) {
        long[] sorted = values.clone();
        Arrays.sort(sorted);
        int[] rank = new int[values.length];
        int[] tree = new int[values.length + 1];
        long total = 0;
        for (long v : values) {
            int at = lowerBound(sorted, v);
            for (int i = lowerBound(sorted, v + 1); i > 0; i &= i - 1) total += tree[i];
            for (int i = at + 1; i < tree.length; i += i & -i) tree[i]++;
        }
        return total;
    }

    static int lowerBound(long[] sorted, long v) {
        int lo = 0, hi = sorted.length;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (sorted[mid] < v) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }

    // Return an array of n + 1 numbers: the number of moves, then the final numbers.
    static long[] lastCircle(int[] a) {
        int n = a.length;
        long[] prefix = new long[n];
        long whole = 0;
        for (int i = 0; i < n; i++) prefix[i] = whole += a[i];
        long[] order = prefix.clone(), rest = new long[n];
        Arrays.sort(order);
        long moves = -risingPairs(prefix), quotients = 0;
        for (int i = 0; i < n; i++) {
            long q = Math.floorDiv(order[i], whole);
            moves += q * (2 * i - n + 1);
            quotients += q;
            rest[i] = order[i] - q * whole;
        }
        moves += risingPairs(rest);
        Arrays.sort(rest);
        long[] result = new long[n + 1];
        result[0] = moves;
        long before = 0;
        for (int j = 0; j <= n; j++) {
            long t = j + quotients - 1;
            long value = rest[(int) Math.floorMod(t, (long) n)] + Math.floorDiv(t, (long) n) * whole;
            if (j > 0) result[j] = value - before;  // viz: card
            before = value;
        }
        return result;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        long[] result = lastCircle(a);
        StringBuilder out = new StringBuilder();
        out.append(result[0]).append('\n');
        for (int i = 1; i <= n; i++) out.append(result[i]).append(i < n ? " " : "\n");
        System.out.print(out);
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
