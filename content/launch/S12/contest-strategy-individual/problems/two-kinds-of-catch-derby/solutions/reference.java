import java.io.*;
import java.util.*;

public class Main {
    static long[] derbyPlan(long limit, long a, long b, int[] kind, int[] slips) {
        int[] size = new int[2];
        for (int k : kind) size[k - 1]++;
        int[][] fish = {new int[size[0]], new int[size[1]]};
        int[] at = new int[2];
        for (int i = 0; i < kind.length; i++) fish[kind[i] - 1][at[kind[i] - 1]++] = slips[i];
        long[][] pre = new long[2][];
        for (int t = 0; t < 2; t++) {
            Arrays.sort(fish[t]);
            pre[t] = new long[size[t] + 1];
            for (int i = 0; i < size[t]; i++) pre[t][i + 1] = pre[t][i] + fish[t][i];
        }
        long total = 0, penalty = 0;
        for (int i = 0; i <= size[0] && i * a <= limit; i++) {
            int j = (int) Math.min(size[1], (limit - i * a) / b);
            long cost = a * i * (i + 1) / 2 + j * (long) i * a + b * j * (j + 1) / 2 + 20 * (pre[0][i] + pre[1][j]);  // viz: split
            if (i + j > total || (i + j == total && cost < penalty)) {
                total = i + j;
                penalty = cost;
            }
        }
        return new long[] {total, penalty};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long limit = in.nextLong(), a = in.nextLong(), b = in.nextLong();
        int[] kind = new int[n], slips = new int[n];
        for (int i = 0; i < n; i++) {
            kind[i] = in.nextInt();
            slips[i] = in.nextInt();
        }
        long[] answer = derbyPlan(limit, a, b, kind, slips);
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
