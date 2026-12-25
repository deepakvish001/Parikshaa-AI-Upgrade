import java.io.*;
import java.util.*;

public class Main {
    static void add(TreeMap<Integer, Integer> bag, int x) {
        bag.merge(x, 1, Integer::sum);
    }

    static void remove(TreeMap<Integer, Integer> bag, int x) {
        bag.merge(x, -1, (old, one) -> old == 1 ? null : old - 1);
    }

    static long canalCost(int[] a, int[] u, int[] d) {
        TreeMap<Integer, Integer> low = new TreeMap<>(), high = new TreeMap<>();
        int lows = 0, highs = 0, n = a.length;
        long total = 0;
        for (int i = 0; i < n; i++) {
            add(low, a[i]);
            add(high, a[i]);
            lows++;
            highs++;
            int big = low.lastKey(), small = high.firstKey();
            if (big > small) {
                total += big - small;  // viz: cross
                remove(low, big);
                remove(high, small);
                add(low, small);
                add(high, big);
            }
            if (i + 1 == n) break;  // viz: keep
            while (lows > d[i]) {
                remove(low, low.firstKey());
                lows--;
            }
            while (highs > u[i]) {
                remove(high, high.lastKey());
                highs--;
            }
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n], u = new int[n - 1], d = new int[n - 1];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        for (int i = 0; i < n - 1; i++) u[i] = in.nextInt();
        for (int i = 0; i < n - 1; i++) d[i] = in.nextInt();
        System.out.println(canalCost(a, u, d));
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
