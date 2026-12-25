import java.io.*;
import java.util.*;

public class Main {
    // cnt[j] sacks weigh 2^j kg. Return one answer for each plan.
    static int[] fewestCarts(int n, int k, int q, int[] cap, int[] cnt, int[] trips) {
        int[] order = cap.clone();
        Arrays.sort(order);
        long[][] spaces = new long[k][n + 1];
        long[] demand = new long[k];
        long total = 0;
        for (int j = k - 1; j >= 0; j--) {
            total = total * 2 + cnt[j];
            demand[j] = total;
            for (int i = 0; i < n; i++) spaces[j][i + 1] = spaces[j][i] + (order[n - 1 - i] >> j);
        }
        int[] answers = new int[q];
        for (int p = 0; p < q; p++) {
            int limit = trips[p];
            int hired = 0;
            for (int j = k - 1; j >= 0; j--) {
                long need = (demand[j] + limit - 1) / limit;  // viz: size
                if (hired <= n && spaces[j][hired] < need) {
                    int low = hired + 1, high = n + 1;
                    while (low < high) {
                        int mid = (low + high) / 2;
                        if (spaces[j][mid] >= need) high = mid;
                        else low = mid + 1;
                    }
                    hired = low;
                }
            }
            answers[p] = hired <= n ? hired : -1;  // viz: plan
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt(), q = in.nextInt();
        int[] cap = new int[n], cnt = new int[k], trips = new int[q];
        for (int i = 0; i < n; i++) cap[i] = in.nextInt();
        for (int i = 0; i < k; i++) cnt[i] = in.nextInt();
        for (int i = 0; i < q; i++) trips[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int v : fewestCarts(n, k, q, cap, cnt, trips)) out.append(v).append(' ');
        System.out.println(out.toString().trim());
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
