import java.io.*;
import java.util.*;

public class Main {
    // Return the number of timetables modulo 998244353.
    static int countTimetables(int n, int m, int[] need, int[] size) {
        final long MOD = 998244353;
        long[][] choose = new long[31][31];
        for (int a = 0; a <= 30; a++) {
            choose[a][0] = 1;
            for (int b = 1; b <= a; b++) choose[a][b] = choose[a - 1][b - 1] + choose[a - 1][b];
        }
        int[] start = new int[4];
        int left = 0, total = 0;
        for (int v : need) {
            start[v]++;
            left += v;
        }
        for (int d : size) total += d;
        if (left != total) return 0;
        long[][][][] cur = new long[31][31][4][4];  // [c2][c3][p][q]; c1 follows from what is left
        cur[start[2]][start[3]][0][0] = 1;
        for (int d : size) {
            long[][][][] nxt = new long[31][31][4][4];
            for (int c2 = 0; c2 <= n; c2++)
                for (int c3 = 0; c2 + c3 <= n; c3++)
                    for (int p = 0; p <= 3; p++)
                        for (int q = 0; q <= 3; q++) {
                            long value = cur[c2][c3][p][q];
                            if (value == 0) continue;
                            int c1 = left - 2 * c2 - 3 * c3;
                            for (int a3 = 0; a3 <= Math.min(d, c3); a3++)
                                for (int a2 = 0; a2 <= Math.min(d - a3, c2 - q); a2++) {
                                    int a1 = d - a3 - a2;
                                    if (a1 > c1 - p) continue;
                                    long pick = choose[c3][a3] * choose[c2 - q][a2] % MOD * choose[c1 - p][a1] % MOD;
                                    int x = c2 - a2 + a3, y = c3 - a3;
                                    nxt[x][y][a2][a3] = (nxt[x][y][a2][a3] + value * pick) % MOD;  // viz: take
                                }
                        }
            cur = nxt;
            left -= d;
        }
        return (int) cur[0][0][0][0];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] need = new int[n], size = new int[m];
        for (int i = 0; i < n; i++) need[i] = in.nextInt();
        for (int j = 0; j < m; j++) size[j] = in.nextInt();
        System.out.println(countTimetables(n, m, need, size));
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
