import java.io.*;
import java.util.*;

public class Main {
    // r and c are numbered from 1. Return the number of walks modulo 1000000007.
    static long countEscapes(int rows, int cols, int moves, int r, int c) {
        final long mod = 1000000007L;
        int[] dx = {-1, 1, 0, 0};
        int[] dy = {0, 0, -1, 1};
        long[][] ways = new long[rows][cols];
        ways[r - 1][c - 1] = 1;
        long total = 0;
        for (int step = 0; step < moves; step++) {
            long[][] fresh = new long[rows][cols];
            for (int x = 0; x < rows; x++) {
                for (int y = 0; y < cols; y++) {
                    long here = ways[x][y];
                    if (here == 0) continue;
                    for (int d = 0; d < 4; d++) {
                        int a = x + dx[d], b = y + dy[d];
                        if (a >= 0 && a < rows && b >= 0 && b < cols) {
                            fresh[a][b] = (fresh[a][b] + here) % mod;
                        } else {
                            total = (total + here) % mod;  // viz: out
                        }
                    }
                }
            }
            ways = fresh;
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int rows = in.nextInt(), cols = in.nextInt(), moves = in.nextInt();
        int r = in.nextInt(), c = in.nextInt();
        System.out.println(countEscapes(rows, cols, moves, r, c));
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
