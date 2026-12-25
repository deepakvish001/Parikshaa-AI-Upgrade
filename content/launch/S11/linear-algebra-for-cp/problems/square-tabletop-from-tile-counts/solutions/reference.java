import java.io.*;
import java.util.*;

public class Main {
    static long commonDivisor(long x, long y) {
        while (y != 0) {
            long t = x % y;
            x = y;
            y = t;
        }
        return x;
    }

    static long squareSelections(long[] a) {
        List<Long> base = new ArrayList<>();
        Deque<Long> todo = new ArrayDeque<>();
        for (long x : a) todo.push(x);
        while (!todo.isEmpty()) {
            long x = todo.pop();
            if (x == 1) continue;
            boolean split = false;
            for (int i = 0; i < base.size(); i++) {
                long b = base.get(i), g = commonDivisor(x, b);
                if (g == 1) continue;
                base.remove(i);
                todo.push(g);
                todo.push(b / g);
                todo.push(x / g);  // viz: split
                split = true;
                break;
            }
            if (!split) base.add(x);
        }
        List<Long> columns = new ArrayList<>();
        for (long b : base) {
            long r = Math.round(Math.sqrt((double) b));
            if (r * r != b) columns.add(b);
        }
        Map<Integer, BitSet> pivots = new HashMap<>();
        for (long x : a) {
            BitSet row = new BitSet(columns.size());
            for (int k = 0; k < columns.size(); k++)
                while (x % columns.get(k) == 0) {
                    x /= columns.get(k);
                    row.flip(k);
                }
            while (!row.isEmpty()) {
                int top = row.length() - 1;
                BitSet other = pivots.get(top);
                if (other == null) {
                    pivots.put(top, row);  // viz: row
                    break;
                }
                row.xor(other);
            }
        }
        long ways = 1;
        for (int i = pivots.size(); i < a.length; i++) ways = ways * 2 % 1000000007;
        return (ways + 1000000006) % 1000000007;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        System.out.println(squareSelections(a));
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
