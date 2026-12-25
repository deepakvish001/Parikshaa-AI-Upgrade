import java.io.*;
import java.util.*;

public class Main {
    static int narrowestBanner(int[] len) {
        int total = 0, most = 0;
        for (int x : len) {
            total += x + 1;
            most = Math.max(most, x + 1);
        }
        int[] groups = new int[most + 1];
        for (int x : len) groups[x + 1]++;
        int half = total / 2;
        long[] reach = new long[half / 64 + 1];
        reach[0] = 1L;
        for (int value = 2; value <= most; value++) {
            int count = groups[value];
            for (int size = 1; count > 0; size *= 2) {
                int take = Math.min(size, count);
                count -= take;
                if ((long) take * value > half) continue;
                int s = take * value, q = s / 64, r = s % 64;
                for (int w = reach.length - 1; w >= q; w--) {
                    long v = reach[w - q] << r;
                    if (r > 0 && w > q) v |= reach[w - q - 1] >>> (64 - r);
                    reach[w] |= v;  // viz: pack
                }
            }
        }
        int a = half;
        while ((reach[a / 64] >>> (a % 64) & 1) == 0) a--;
        return total - a - 1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] len = new int[n];
        for (int i = 0; i < n; i++) len[i] = in.nextInt();
        System.out.println(narrowestBanner(len));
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
