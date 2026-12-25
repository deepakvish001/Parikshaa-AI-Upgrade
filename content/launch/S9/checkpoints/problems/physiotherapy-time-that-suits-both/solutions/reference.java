import java.io.*;
import java.util.*;

public class Main {
    // Each period is {l, r}. Return {blocks, earliest start}.
    static int[] sharedSlots(int k, int[][] a, int[][] b) {
        Arrays.sort(a, (x, y) -> Integer.compare(x[0], y[0]));
        Arrays.sort(b, (x, y) -> Integer.compare(x[0], y[0]));
        int i = 0, j = 0, blocks = 0, earliest = -1;
        while (i < a.length && j < b.length) {
            int start = Math.max(a[i][0], b[j][0]);
            int end = Math.min(a[i][1], b[j][1]);
            if (end - start >= k) {
                blocks++;
                if (earliest < 0) earliest = start;
            }
            if (a[i][1] < b[j][1]) {
                i++;  // viz: first
            } else {
                j++;  // viz: second
            }
        }
        return new int[] {blocks, earliest};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), k = in.nextInt();
        int[][] a = new int[n][2];
        int[][] b = new int[m][2];
        for (int[] p : a) { p[0] = in.nextInt(); p[1] = in.nextInt(); }
        for (int[] p : b) { p[0] = in.nextInt(); p[1] = in.nextInt(); }
        int[] r = sharedSlots(k, a, b);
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
