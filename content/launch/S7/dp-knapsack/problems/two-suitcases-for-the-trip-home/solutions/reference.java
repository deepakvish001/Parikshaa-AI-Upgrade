import java.io.*;
import java.util.*;

public class Main {
    static int bestPacking(int n, int A, int C, int[] weight, int[] joy) {
        int[][] best = new int[A + 1][C + 1];
        for (int i = 0; i < n; i++) {
            int w = weight[i], j = joy[i];
            for (int a = A; a >= 0; a--) {
                for (int c = C; c >= 0; c--) {
                    if (a >= w && best[a - w][c] + j > best[a][c]) best[a][c] = best[a - w][c] + j;
                    if (c >= w && best[a][c - w] + j > best[a][c]) best[a][c] = best[a][c - w] + j;
                }
            }
            int now = best[A][C];  // viz: gift
        }
        return best[A][C];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int A = in.nextInt();
        int C = in.nextInt();
        int[] weight = new int[n], joy = new int[n];
        for (int i = 0; i < n; i++) {
            weight[i] = in.nextInt();
            joy[i] = in.nextInt();
        }
        System.out.println(bestPacking(n, A, C, weight, joy));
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
