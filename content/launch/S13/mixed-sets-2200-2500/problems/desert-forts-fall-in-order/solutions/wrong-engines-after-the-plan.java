import java.io.*;
import java.util.*;

public class Main {
    // the best split of k engines between two parts, for every k
    static long[] join(long[] x, long[] y) {
        long[] z = new long[x.length];
        for (int k = 0; k < x.length; k++) {
            z[k] = Long.MAX_VALUE;
            for (int i = 0; i <= k; i++) z[k] = Math.min(z[k], x[i] + y[k - i]);
        }
        return z;
    }

    // s[1..n] are the strengths, road[i] < i is joined to i for i = 2..n. Return the least loss.
    static long leastLoss(int n, int engines, long[] s, int[] road) {
        Integer[] order = new Integer[n - 1];
        for (int i = 2; i <= n; i++) order[i - 2] = i;
        Arrays.sort(order, (x, y) -> Long.compare(s[x], s[y]));
        List<List<Integer>> kids = new ArrayList<>();
        for (int i = 0; i <= n; i++) kids.add(new ArrayList<>());
        for (int i : order) kids.get(road[i]).add(i);
        long[] zero = new long[engines + 1];
        long[][] first = new long[n + 1][], either = new long[n + 1][];
        long[] after = zero;
        for (int v = n; v >= 1; v--) {
            long above = v > 1 ? s[road[v]] : 0;
            List<Integer> list = kids.get(v);
            int d = list.size();
            long[][] right = new long[d + 1][];
            right[d] = zero;
            for (int i = d - 1; i >= 0; i--) right[i] = join(right[i + 1], first[list.get(i)]);
            long[] left = zero, up = new long[engines + 1];
            after = right[0].clone();
            for (int k = 0; k <= engines; k++) up[k] = after[k] + above;
            for (int i = 1; i <= d; i++) {
                int c = list.get(i - 1);
                left = join(left, either[c]);
                long[] both = join(left, right[i]);
                for (int k = 0; k <= engines; k++) {
                    after[k] = Math.min(after[k], both[k] + s[c]);
                    up[k] = Math.min(up[k], both[k] + Math.max(s[c], above));
                }
            }
            long[] best = new long[engines + 1];
            for (int k = 0; k <= engines; k++) {
                long free = k > 0 ? right[0][k - 1] : Long.MAX_VALUE;
                after[k] = Math.min(free, after[k] + s[v]);
                up[k] = Math.min(free, up[k] + s[v]);
                best[k] = Math.min(after[k], up[k]);
            }
            first[v] = up; either[v] = best;  // viz: fort
        }
        return after[engines];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), engines = in.nextInt();
        long[] s = new long[n + 1];
        int[] road = new int[n + 1];
        for (int i = 1; i <= n; i++) s[i] = in.nextInt();
        for (int i = 2; i <= n; i++) road[i] = in.nextInt();
        System.out.println(leastLoss(n, engines, s, road));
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
