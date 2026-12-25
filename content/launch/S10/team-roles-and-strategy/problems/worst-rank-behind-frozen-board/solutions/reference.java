import java.io.*;
import java.util.*;

public class Main {
    // Return the worst rank possible when at most k pending deals are confirmed.
    static int worstRank(int s, long p, int k, int[] solved, long[] pen, int[][] pending) {
        int[] needs = new int[solved.length];
        int count = 0;
        for (int i = 0; i < solved.length; i++) {
            int x = Math.max(0, s - solved[i]);
            if (x > pending[i].length) continue;
            int[] smallest = pending[i].clone();
            Arrays.sort(smallest);
            long cost = pen[i];
            for (int j = 0; j < x; j++) cost += smallest[j];
            if (solved[i] + x == s && cost >= p) x++;
            if (x <= smallest.length) needs[count++] = x;  // viz: need
        }
        Arrays.sort(needs, 0, count);
        int rank = 1;
        for (int i = 0; i < count; i++) {
            if (needs[i] > k) break;
            k -= needs[i];
            rank++;  // viz: take
        }
        return rank;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt(), s = in.nextInt();
        long p = in.nextLong();
        int k = in.nextInt();
        int[] solved = new int[m];
        long[] pen = new long[m];
        int[][] pending = new int[m][];
        for (int i = 0; i < m; i++) {
            solved[i] = in.nextInt();
            pen[i] = in.nextLong();
            pending[i] = new int[in.nextInt()];
            for (int j = 0; j < pending[i].length; j++) pending[i][j] = in.nextInt();
        }
        System.out.println(worstRank(s, p, k, solved, pen, pending));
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
