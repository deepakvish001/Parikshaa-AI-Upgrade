import java.io.*;
import java.util.*;

public class Main {
    static long[] sentBack(int[] c, int[][] groups, long[][] questions) {
        int k = c.length, full = 1 << k;
        long[] shortage = new long[full];
        for (int[] x : groups) shortage[x[0]] += x[1];
        for (int j = 0; j < k; j++)
            for (int s = 0; s < full; s++)
                if ((s >> j & 1) == 1) shortage[s] += shortage[s ^ (1 << j)];
        long[] room = new long[full];
        for (int s = 1; s < full; s++) room[s] = room[s & (s - 1)] + c[Integer.numberOfTrailingZeros(s)];
        for (int s = 0; s < full; s++) shortage[s] -= room[s];
        for (int j = 0; j < k; j++) {
            for (int s = 0; s < full; s++)
                if ((s >> j & 1) == 0) shortage[s] = Math.max(shortage[s], shortage[s | (1 << j)]);  // viz: pull
        }
        long[] result = new long[questions.length];
        for (int i = 0; i < questions.length; i++) result[i] = Math.max(shortage[0], shortage[(int) questions[i][0]] + questions[i][1]);
        return result;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int k = in.nextInt(), g = in.nextInt(), q = in.nextInt();
        int[] c = new int[k];
        for (int i = 0; i < k; i++) c[i] = in.nextInt();
        int[][] groups = new int[g][2];
        for (int i = 0; i < g; i++) {
            groups[i][0] = in.nextInt();
            groups[i][1] = in.nextInt();
        }
        long[][] questions = new long[q][2];
        for (int i = 0; i < q; i++) {
            questions[i][0] = in.nextLong();
            questions[i][1] = in.nextLong();
        }
        StringBuilder out = new StringBuilder();
        for (long v : sentBack(c, groups, questions)) out.append(v).append('\n');
        System.out.print(out);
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
