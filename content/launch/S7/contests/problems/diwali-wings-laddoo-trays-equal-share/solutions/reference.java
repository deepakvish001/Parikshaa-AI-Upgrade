import java.io.*;
import java.util.*;

public class Main {
    static long fewestLaddoos(int[] a, int[] b, int k) {
        final long NONE = Long.MAX_VALUE;
        long[] best = new long[k];
        java.util.Arrays.fill(best, NONE);
        best[0] = 0;
        for (int i = 0; i < a.length; i++) {
            long[] nw = new long[k];
            java.util.Arrays.fill(nw, NONE);
            for (int tray : new int[] {a[i], b[i]}) {
                int shift = tray % k;  // viz: tray
                for (int r = 0; r < k; r++) {
                    if (best[r] == NONE) continue;
                    int s = (r + shift) % k;
                    nw[s] = Math.min(nw[s], best[r] + tray);
                }
            }
            best = nw;
        }
        return best[0] == NONE ? -1 : best[0];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] a = new int[n];
        int[] b = new int[n];
        for (int i = 0; i < n; i++) {
            a[i] = in.nextInt();
            b[i] = in.nextInt();
        }
        System.out.println(fewestLaddoos(a, b, k));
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
