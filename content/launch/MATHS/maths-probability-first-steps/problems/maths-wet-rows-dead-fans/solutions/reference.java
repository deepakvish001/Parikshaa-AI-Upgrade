import java.io.*;
import java.util.*;

public class Main {
    static long gcdOf(long x, long y) {
        return y == 0 ? x : gcdOf(y, x % y);
    }

    // Return {p, q}: the probability that a random bench is good.
    static long[] goodBench(int R, int C, int[] wet, int[] dead) {
        boolean[] badRow = new boolean[R + 1];
        boolean[] badColumn = new boolean[C + 1];
        int a = 0, b = 0;
        for (int row : wet) {
            if (!badRow[row]) a++;  // viz: row
            badRow[row] = true;
        }
        for (int column : dead) {
            if (!badColumn[column]) b++;  // viz: column
            badColumn[column] = true;
        }
        long good = (long) (R - a) * (C - b);
        long total = (long) R * C;
        long g = gcdOf(good, total);
        return new long[] {good / g, total / g};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int R = in.nextInt(), C = in.nextInt(), m = in.nextInt(), k = in.nextInt();
        int[] wet = new int[m];
        int[] dead = new int[k];
        for (int i = 0; i < m; i++) wet[i] = in.nextInt();
        for (int i = 0; i < k; i++) dead[i] = in.nextInt();
        long[] answer = goodBench(R, C, wet, dead);
        System.out.println(answer[0] + " " + answer[1]);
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
