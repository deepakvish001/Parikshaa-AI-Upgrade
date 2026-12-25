import java.io.*;
import java.util.*;

public class Main {
    // Return {p, q}: the best total a / total b in lowest terms.
    static long[] bestRate(int k, int c, int[] s, int[] a, int[] b) {
        int n = s.length;
        long p = 0, q = 1;
        long[] key = new long[n];
        int[] used = new int[n + 1];
        while (true) {
            for (int i = 0; i < n; i++) key[i] = (a[i] * q - b[i] * p) * 131072 + i;
            Arrays.sort(key);
            Arrays.fill(used, 0);
            long cases = 0, hours = 0;
            int left = k;
            for (int j = n - 1; j >= 0 && left > 0; j--) {
                int i = (int) Math.floorMod(key[j], 131072L);
                if (used[s[i]] < c) {
                    used[s[i]]++;
                    cases += a[i];
                    hours += b[i];
                    left--;
                }
            }
            long better = cases * q - hours * p;  // viz: round
            if (better <= 0) return new long[] {p, q};
            long x = cases, y = hours;
            while (y != 0) {
                long r = x % y;
                x = y;
                y = r;
            }
            p = cases / x;
            q = hours / x;
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt(), c = in.nextInt();
        int[] s = new int[n], a = new int[n], b = new int[n];
        for (int i = 0; i < n; i++) {
            s[i] = in.nextInt();
            a[i] = in.nextInt();
            b[i] = in.nextInt();
        }
        long[] r = bestRate(k, c, s, a, b);
        System.out.println(r[0] + " " + r[1]);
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
