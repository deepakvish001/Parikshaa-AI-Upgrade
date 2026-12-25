import java.io.*;
import java.util.*;

public class Main {
    static long bestBlend(int n, int k, long s, long[][] w) {
        int mid = (n - 1) / 2;
        long[][] cols = new long[k][n];
        long total = 0, need = s;
        for (int j = 0; j < k; j++) {
            for (int i = 0; i < n; i++) cols[j][i] = w[i][j];
            Arrays.sort(cols[j]);
            long middle = cols[j][mid];  // viz: median
            for (long v : cols[j]) total += Math.abs(v - middle);
            need -= middle;
        }
        int step = need > 0 ? 1 : -1;
        need = Math.abs(need);
        int rank = mid;
        while (need > 0) {
            long room = 0;
            for (int j = 0; j < k; j++) room += Math.abs(cols[j][rank + step] - cols[j][rank]);
            long price = step > 0 ? 2 * rank + 2 - n : n - 2 * rank;
            long used = Math.min(room, need);
            total += used * price;  // viz: move
            need -= used;
            rank += step;
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        long s = in.nextLong();
        long[][] w = new long[n][k];
        for (int i = 0; i < n; i++)
            for (int j = 0; j < k; j++) w[i][j] = in.nextLong();
        System.out.println(bestBlend(n, k, s, w));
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
