import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    static long flexibleRows(int m, long n, int[] sizes) {
        int full = (1 << m) - 1;
        long[] many = new long[m];
        for (int w : sizes) many[w % m]++;

        // all sets of leftovers that can appear, as bit masks
        int[] number = new int[1 << m];
        Arrays.fill(number, -1);
        number[1] = 0;
        ArrayList<Integer> sets = new ArrayList<>();
        sets.add(1);
        ArrayList<int[]> after = new ArrayList<>();
        for (int s = 0; s < sets.size(); s++) {
            int have = sets.get(s);
            int[] to = new int[m];
            for (int r = 0; r < m; r++) {
                if (many[r] == 0) continue;
                int grown = have | ((have << r | have >> (m - r)) & full);
                if (number[grown] < 0) {
                    number[grown] = sets.size();
                    sets.add(grown);
                }
                to[r] = number[grown];
            }
            after.add(to);
        }

        // the polynomial: a set with h * (its period) = m waits with the same number of types
        long[] poly = {1};
        for (int h = 1; h <= m; h++) {
            if (m % h != 0) continue;
            long stay = 0;
            for (int r = 0; r < m; r++) {
                if (r * h % m == 0) stay += many[r];
            }
            for (int turn = 0; turn < m / h; turn++) {
                long[] longer = new long[poly.length + 1];
                for (int i = 0; i < poly.length; i++) {
                    longer[i + 1] = (longer[i + 1] + poly[i]) % MOD;
                    longer[i] = (longer[i] + (MOD - stay) * poly[i]) % MOD;
                }
                poly = longer;
            }
        }
        int order = poly.length - 1;

        // terms.get(j) is the answer for a row of j baskets
        int count = sets.size();
        long[] ways = new long[count];
        for (int s = 0; s < count; s++) ways[s] = sets.get(s) == full ? 1 : 0;
        ArrayList<Long> terms = new ArrayList<>();
        for (int j = 0; j < order; j++) {
            terms.add(ways[0]);  // viz: term
            long[] fresh = new long[count];
            for (int s = 0; s < count; s++) {
                long total = 0;
                int[] to = after.get(s);
                for (int r = 0; r < m; r++) total += many[r] * ways[to[r]];
                fresh[s] = total % MOD;
            }
            ways = fresh;
        }

        // x^n modulo the polynomial
        long[] power = new long[order];
        power[0] = 1;
        n = (int) n & 2147483647;
        for (int bit = 62; bit >= 0; bit--) {
            long[] square = new long[2 * order];
            int shift = (int) (n >> bit & 1);
            for (int i = 0; i < order; i++) {
                for (int j = 0; j < order; j++) {
                    square[i + j + shift] = (square[i + j + shift] + power[i] * power[j]) % MOD;
                }
            }
            for (int top = 2 * order - 1; top >= order; top--) {
                long x = MOD - square[top];
                for (int i = 0; i < order; i++) {
                    square[top - order + i] = (square[top - order + i] + x * poly[i]) % MOD;
                }
            }
            for (int i = 0; i < order; i++) power[i] = square[i];
        }
        long answer = 0;
        for (int i = 0; i < order; i++) answer = (answer + power[i] * terms.get(i)) % MOD;
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt();
        int k = in.nextInt();
        long n = in.nextLong();
        int[] sizes = new int[k];
        for (int i = 0; i < k; i++) sizes[i] = in.nextInt();
        System.out.println(flexibleRows(m, n, sizes));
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
