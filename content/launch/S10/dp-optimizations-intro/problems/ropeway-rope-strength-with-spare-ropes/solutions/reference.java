import java.io.*;
import java.util.*;

public class Main {
    // Levels 1..n, k ropes, a hours when a rope holds, b hours when it snaps. Return the hours that are always enough.
    static int quickestTest(int n, int k, int a, int b) {
        int need = n + 1;
        int longest = Math.max(a, b);
        int size = longest + 1;
        int[][] seen = new int[k + 1][size];
        for (int[] row : seen) Arrays.fill(row, 1);
        int t = 0;
        while (seen[k][t % size] < need) {
            t++;
            int now = t % size;
            for (int c = 1; c <= k; c++) {
                int total = 1;
                if (t >= longest) total = Math.min(need, seen[c][(t - a) % size] + seen[c - 1][(t - b) % size]);
                seen[c][now] = total;  // viz: count
            }
        }
        return t;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        int a = in.nextInt();
        int b = in.nextInt();
        System.out.println(quickestTest(n, k, a, b));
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
