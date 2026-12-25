import java.io.*;
import java.util.*;

public class Main {
    static long bestProfit(int[] earn, int L, int g, int c) {
        int n = earn.length;
        long[] total = new long[n + 1];
        long[] best = new long[n + 1];
        for (int i = 1; i <= n; i++) {
            total[i] = total[i - 1] + earn[i - 1];
            best[i] = best[i - 1];
            if (i >= L) {
                long job = total[i] - total[i - L] - c + best[Math.max(0, i - L - g)];
                best[i] = Math.max(best[i], job);  // viz: day
            }
        }
        return best[n];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int L = in.nextInt();
        int g = in.nextInt();
        int c = in.nextInt();
        int[] earn = new int[n];
        for (int i = 0; i < n; i++) earn[i] = in.nextInt();
        System.out.println(bestProfit(earn, L, g, c));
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
