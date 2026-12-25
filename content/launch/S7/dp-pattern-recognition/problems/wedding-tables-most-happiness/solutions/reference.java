import java.io.*;
import java.util.*;

public class Main {
    static int happiestSeating(int[][] like, int s) {
        int n = like.length, size = 1 << n;
        int[] score = new int[size], best = new int[size];
        for (int mask = 1; mask < size; mask++) {
            int low = Integer.numberOfTrailingZeros(mask), rest = mask & (mask - 1);
            score[mask] = score[rest];
            for (int j = low + 1; j < n; j++)
                if ((rest >> j & 1) == 1) score[mask] += like[low][j];
        }
        for (int mask = 1; mask < size; mask++) {
            int first = mask & -mask, others = mask ^ first;
            int top = Integer.MIN_VALUE;
            for (int sub = others;; sub = (sub - 1) & others) {
                int table = sub | first;
                if (Integer.bitCount(table) <= s) top = Math.max(top, score[table] + best[mask ^ table]);
                if (sub == 0) break;
            }
            best[mask] = top;  // viz: set
        }
        return best[size - 1];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), s = in.nextInt();
        int[][] like = new int[n][n];
        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++) like[i][j] = in.nextInt();
        System.out.println(happiestSeating(like, s));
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
