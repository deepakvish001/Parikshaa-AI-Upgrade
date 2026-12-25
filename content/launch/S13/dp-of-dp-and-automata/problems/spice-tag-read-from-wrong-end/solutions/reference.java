import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    // m[j][x][y] counts the ways from state x to state y with j different places
    static long[][][] times(long[][][] a, long[][][] b) {
        int t = a.length - 1, rows = a[0].length, size = b[0].length;
        long[][][] c = new long[t + 1][rows][size];
        for (int i = 0; i <= t; i++) {
            for (int x = 0; x < rows; x++) {
                for (int z = 0; z < size; z++) {
                    long p = a[i][x][z];
                    if (p == 0) continue;
                    for (int j = 0; i + j <= t; j++) {
                        long[] to = c[i + j][x];
                        long[] from = b[j][z];
                        for (int y = 0; y < size; y++) to[y] = (to[y] + p * from[y]) % MOD;
                    }
                }
            }
        }
        return c;
    }

    static long riskyTags(int B, long L, int k, int c, int t) {
        int size = k * k;
        ArrayList<int[]> low = new ArrayList<>();
        ArrayList<int[]> high = new ArrayList<>();
        for (int carry = 0; carry < k; carry++) {
            for (int a = 0; a < B; a++) {
                int out = (k * a + carry) / B, digit = (k * a + carry) % B;
                low.add(new int[] {carry, out, a, digit});  // viz: low
                high.add(new int[] {out, carry, a, digit});
            }
        }

        long[][][] step = new long[t + 1][size][size];
        for (int[] p : low) {
            for (int[] q : high) {
                int miss = (p[3] != q[2] ? 1 : 0) + (q[3] != p[2] ? 1 : 0);
                if (miss <= t) step[miss][p[0] * k + q[0]][p[1] * k + q[1]]++;
            }
        }

        long[][][] row = new long[t + 1][1][size];
        row[0][0][c * k] = 1;
        for (long pairs = L / 2; pairs > 0; pairs >>= 1) {
            if ((pairs & 1) == 1) row = times(row, step);
            if (pairs > 1) step = times(step, step);
        }

        long answer = 0;
        for (int carry = 0; carry < k; carry++) {
            for (int need = 0; need < k; need++) {
                if (L % 2 == 0) {
                    if (carry != need) continue;
                    for (int j = 0; j <= t; j++) answer += row[j][0][carry * k + need];
                    continue;
                }
                for (int a = 0; a < B; a++) {
                    int out = (k * a + carry) / B, digit = (k * a + carry) % B;
                    if (out != need) continue;
                    int miss = digit != a ? 1 : 0;
                    for (int j = 0; j + miss <= t; j++) answer += row[j][0][carry * k + need];
                }
            }
        }
        return answer % MOD;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int B = in.nextInt();
        long L = in.nextLong();
        int k = in.nextInt();
        int c = in.nextInt();
        int t = in.nextInt();
        System.out.println(riskyTags(B, L, k, c, t));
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
