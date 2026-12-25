import java.io.*;
import java.util.*;

public class Main {
    static final int SIZE = 1000000;

    static void side(int[][] ends, long[] cross) {
        int n = ends.length;
        long[] order = new long[n];
        for (int i = 0; i < n; i++) order[i] = (long) (SIZE - ends[i][1]) * 100000 + i;
        Arrays.sort(order);
        int[] tree = new int[SIZE + 1];
        for (int start = 0, stop = 0; start < n; start = stop) {
            while (stop < n && order[stop] / 100000 == order[start] / 100000) stop++;
            for (int k = start; k < stop; k++) {
                int i = (int) (order[k] % 100000), inside = 0;
                for (int j = ends[i][1] - 1; j > 0; j &= j - 1) inside += tree[j];
                for (int j = ends[i][0]; j > 0; j &= j - 1) inside -= tree[j];
                cross[i] += inside;  // viz: count
            }
            for (int k = start; k < stop; k++)
                for (int j = ends[(int) (order[k] % 100000)][0]; j <= SIZE; j += j & -j) tree[j]++;
        }
    }

    // cables[i] = {a, b} with a < b <= 1000000. Return {cable, crossings, remaining pairs}.
    static long[] worstCable(int n, int[][] cables) {
        long[] cross = new long[n];
        side(cables, cross);
        int[][] mirror = new int[n][];
        for (int i = 0; i < n; i++) mirror[i] = new int[] {SIZE + 1 - cables[i][1], SIZE + 1 - cables[i][0]};
        side(mirror, cross);
        int best = 0;
        long total = 0;
        for (int i = 0; i < n; i++) {
            total += cross[i];
            if (cross[i] > cross[best]) best = i;
        }
        return new long[] {best + 1, cross[best], total / 2 - cross[best]};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[][] cables = new int[n][2];
        for (int[] c : cables) {
            c[0] = in.nextInt();
            c[1] = in.nextInt();
        }
        long[] answer = worstCable(n, cables);
        System.out.println(answer[0] + " " + answer[1] + " " + answer[2]);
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
