import java.io.*;
import java.util.*;

public class Main {
    // returns null when there is no filling
    static List<Integer> neededPlanks(int w, int[] a) {
        int n = a.length, words = w / 64 + 1;
        long[][] before = new long[n + 1][words];
        before[0][0] = 1L;
        for (int i = 0; i < n; i++) {
            int q = a[i] / 64, r = a[i] % 64;
            for (int k = 0; k < words; k++) {
                long v = before[i][k];
                if (k >= q) v |= before[i][k - q] << r;
                if (r > 0 && k > q) v |= before[i][k - q - 1] >>> (64 - r);
                before[i + 1][k] = v;
            }
        }
        if ((before[n][w / 64] >>> (w % 64) & 1) == 0) return null;
        long[] open = new long[words];
        open[w / 64] |= 1L << (w % 64);
        List<Integer> needed = new ArrayList<>();
        for (int i = n - 1; i >= 0; i--) {
            boolean other = false;
            for (int k = 0; k < words && !other; k++) other = (before[i][k] & open[k]) != 0;
            if (!other) needed.add(i + 1);
            int q = a[i] / 64, r = a[i] % 64;
            for (int k = 0; k + q < words; k++) {
                long v = open[k + q] >>> r;
                if (r > 0 && k + q + 1 < words) v |= open[k + q + 1] << (64 - r);
                open[k] |= v;  // viz: plank
            }
        }
        Collections.reverse(needed);
        return needed;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), w = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        List<Integer> needed = neededPlanks(w, a);
        if (needed == null) {
            System.out.println(-1);
            return;
        }
        System.out.println(needed.size());
        StringBuilder line = new StringBuilder();
        for (int x : needed) line.append(line.length() > 0 ? " " : "").append(x);
        if (!needed.isEmpty()) System.out.println(line);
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
