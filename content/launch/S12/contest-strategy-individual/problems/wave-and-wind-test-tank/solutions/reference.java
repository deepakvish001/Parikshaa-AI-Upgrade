import java.io.*;
import java.util.*;

public class Main {
    static int n, top;
    static int[] tree, sortedWind;

    static int kth(int k) {
        int pos = 0;
        for (int step = top; step > 0; step /= 2)
            if (pos + step <= n && tree[pos + step] < k) {
                pos += step;
                k -= tree[pos];
            }
        return sortedWind[pos];
    }

    static int mostHacks(long h, long budget, int[] wave, int[] wind) {
        n = wave.length;
        long[] boats = new long[n], byWind = new long[n];
        for (int i = 0; i < n; i++) boats[i] = -(wave[i] * 100000000L + wind[i]);
        Arrays.sort(boats);
        int[] a = new int[n], rank = new int[n];
        for (int i = 0; i < n; i++) {
            a[i] = (int) (-boats[i] / 100000000L);
            byWind[i] = (-boats[i] % 100000000L) * 100000L + i;
        }
        Arrays.sort(byWind);
        sortedWind = new int[n];
        for (int i = 0; i < n; i++) {
            rank[(int) (byWind[i] % 100000L)] = i + 1;
            sortedWind[i] = (int) (byWind[i] / 100000L);
        }
        top = 1;
        while (top * 2 <= n) top *= 2;
        tree = new int[n + 1];
        int lo = 0, hi = (int) Math.min(n, budget / h);
        while (lo < hi) {
            int want = (lo + hi + 1) / 2;
            Arrays.fill(tree, 0);
            long best = Long.MAX_VALUE;
            for (int size = 0; size < n; size++) {
                int need = want - (n - size);
                long y = need > 0 ? kth(need) + 1L : 0;
                best = Math.min(best, a[size] + 1L + y);
                for (int i = rank[size]; i <= n; i += i & -i) tree[i]++;
            }
            best = Math.min(best, kth(want) + 1L);  // viz: cost
            long total = best + h * want;  // viz: try
            if (total <= budget) lo = want;
            else hi = want - 1;
        }
        return lo;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int count = in.nextInt();
        long h = in.nextLong(), budget = in.nextLong();
        int[] wave = new int[count], wind = new int[count];
        for (int i = 0; i < count; i++) {
            wave[i] = in.nextInt();
            wind[i] = in.nextInt();
        }
        System.out.println(mostHacks(h, budget, wave, wind));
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
