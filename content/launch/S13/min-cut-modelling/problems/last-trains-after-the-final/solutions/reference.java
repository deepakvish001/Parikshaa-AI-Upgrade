import java.io.*;
import java.util.*;

public class Main {
    // seats[1..m]; groups[i] = {a, d, w}. Return the largest number of people.
    static long mostPassengers(int m, int[] seats, int[][] groups) {
        List<List<int[]>> here = new ArrayList<>();
        for (int j = 0; j <= m; j++) here.add(new ArrayList<>());
        for (int[] g : groups) here.get(g[0]).add(g);
        long[] best = {0};
        for (int j = m; j >= 1; j--) {
            int size = m - j + 1;
            long[] nxt = new long[size + 1], step = new long[size + 3];
            for (int k = 0; k <= size; k++) {
                long paid = k < size ? best[k] + seats[j] : Long.MAX_VALUE;
                long unpaid = k > 0 ? best[k - 1] : Long.MAX_VALUE;
                nxt[k] = Math.min(paid, unpaid);
            }
            for (int[] g : here.get(j)) {
                long d = g[1], w = g[2];
                step[1] += w;
                int full = (int) (d / w);
                if (full < size) {
                    step[full + 1] += d - full * w - w;
                    step[full + 2] -= d - full * w;
                }
            }
            long grow = 0, total = 0;
            for (int k = 1; k <= size; k++) {
                grow += step[k];
                total += grow;
                nxt[k] += total;
            }
            best = nxt;  // viz: train
        }
        long answer = best[0];
        for (long x : best) answer = Math.min(answer, x);
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] seats = new int[m + 1];
        for (int j = 1; j <= m; j++) seats[j] = in.nextInt();
        int[][] groups = new int[n][3];
        for (int[] g : groups) for (int x = 0; x < 3; x++) g[x] = in.nextInt();
        System.out.println(mostPassengers(m, seats, groups));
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
