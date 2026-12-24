import java.io.*;
import java.util.*;

public class Main {
    // Return the largest total with at most k heats and the rest after each.
    static long bestPoints(int[] p, int[] r, int k) {
        int n = p.length;
        long[] fewer = new long[n + 1];
        for (int swims = 1; swims <= k; swims++) {
            long[] row = new long[n + 1];
            for (int i = n - 1; i >= 0; i--) {
                long swim = p[i] + fewer[Math.min(n, i + r[i] + 1)];
                row[i] = Math.max(row[i + 1], swim);  // viz: heat
            }
            fewer = row;
        }
        return fewer[0];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] p = new int[n];
        int[] r = new int[n];
        for (int i = 0; i < n; i++) {
            p[i] = in.nextInt();
            r[i] = in.nextInt();
        }
        System.out.println(bestPoints(p, r, k));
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
