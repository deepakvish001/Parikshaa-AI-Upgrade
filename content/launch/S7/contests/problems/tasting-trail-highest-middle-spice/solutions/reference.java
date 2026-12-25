import java.io.*;
import java.util.*;

public class Main {
    // s[i] is the spice of counter i (1-based); lane k goes from from[k] to to[k], from[k] < to[k].
    // Return the largest middle spice over trails from 1 to n, or -1.
    static int bestMiddle(int n, int[] s, int[] from, int[] to) {
        int m = from.length;
        int[] head = new int[n + 1], next = new int[m];
        Arrays.fill(head, -1);
        for (int k = 0; k < m; k++) {
            next[k] = head[to[k]];
            head[to[k]] = k;
        }
        int[] levels = Arrays.copyOfRange(s, 1, n + 1);
        Arrays.sort(levels);
        int[] total = new int[n + 1];
        if (solve(1, n, s, from, head, next, total) == -1000000000) return -1;
        int low = 0, high = n - 1;
        while (low < high) {
            int mid = (low + high + 1) / 2;
            if (solve(levels[mid], n, s, from, head, next, total) > 0) low = mid;  // viz: ask
            else high = mid - 1;
        }
        return levels[low];
    }

    static int solve(int x, int n, int[] s, int[] from, int[] head, int[] next, int[] total) {
        int far = -1000000000;
        total[1] = s[1] >= x ? 1 : -1;
        for (int v = 2; v <= n; v++) {
            int best = far;
            for (int k = head[v]; k >= 0; k = next[k]) best = Math.max(best, total[from[k]]);
            total[v] = best > far ? best + (s[v] >= x ? 1 : -1) : far;  // viz: reach
        }
        return total[n];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] s = new int[n + 1];
        for (int i = 1; i <= n; i++) s[i] = in.nextInt();
        int[] from = new int[m], to = new int[m];
        for (int k = 0; k < m; k++) {
            from[k] = in.nextInt();
            to[k] = in.nextInt();
        }
        System.out.println(bestMiddle(n, s, from, to));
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
