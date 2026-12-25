import java.io.*;
import java.util.*;

public class Main {
    // Return the fewest changes.
    static int fewestChanges(int[] a, int m) {
        int n = a.length;
        int[] d = new int[2 * m + 2];
        for (int i = 0; i < n / 2; i++) {
            int x = Math.min(a[i], a[n - 1 - i]);
            int y = Math.max(a[i], a[n - 1 - i]);
            d[2] += 2;
            d[x + 1] -= 1;
            d[x + y] -= 1;
            d[x + y + 1] += 1;
            d[y + m + 1] += 1;  // viz: pair
        }
        int best = n, cost = 0;
        for (int t = 2; t <= 2 * m; t++) {
            cost += d[t];
            if (cost < best) best = cost;
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(fewestChanges(a, m));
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
