import java.io.*;
import java.util.*;

public class Main {
    // Each trail is {a, b, w}.
    static long countTreks(int n, int[][] trails) {
        int[][] order = trails.clone();
        java.util.Arrays.sort(order, (x, y) -> y[2] - x[2]);
        int words = n / 64 + 1;
        long[][] reach = new long[n + 1][words];
        long[][] old = new long[n + 1][];
        int[] mark = new int[n + 1];
        int i = 0, round = 0;
        while (i < order.length) {
            int j = i;
            while (j < order.length && order[j][2] == order[i][2]) j++;
            round++;
            for (int k = i; k < j; k++) {
                for (int side = 0; side < 2; side++) {
                    int camp = order[k][side];
                    if (mark[camp] == round) continue;
                    mark[camp] = round;
                    if (old[camp] == null) old[camp] = new long[words];
                    System.arraycopy(reach[camp], 0, old[camp], 0, words);
                }
            }
            for (int k = i; k < j; k++) {
                int a = order[k][0], b = order[k][1];
                for (int w = 0; w < words; w++) {
                    reach[a][w] |= old[b][w];
                    reach[b][w] |= old[a][w];
                }
                reach[a][b / 64] |= 1L << (b % 64);  // viz: join
                reach[b][a / 64] |= 1L << (a % 64);
            }
            i = j;
        }
        long total = 0;
        for (int camp = 1; camp <= n; camp++) {
            for (long bits : reach[camp]) total += Long.bitCount(bits);
            if ((reach[camp][camp / 64] >>> (camp % 64) & 1) != 0) total--;
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[][] trails = new int[m][3];
        for (int[] t : trails) {
            t[0] = in.nextInt();
            t[1] = in.nextInt();
            t[2] = in.nextInt();
        }
        System.out.println(countTreks(n, trails));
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
