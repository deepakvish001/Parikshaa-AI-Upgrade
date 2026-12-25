import java.io.*;
import java.util.*;

public class Main {
    static long bestPay(int[] need, int[] pay) {
        int n = need.length;
        long[] best = new long[n + 1];
        for (int i = n - 1; i >= 0; i--) {
            best[i] = best[i + 1];
            if (i + need[i] <= n) {
                best[i] = Math.max(best[i], pay[i] + best[i + need[i]]);  // viz: day
            }
        }
        return best[0];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] need = new int[n];
        int[] pay = new int[n];
        for (int i = 0; i < n; i++) need[i] = in.nextInt();
        for (int i = 0; i < n; i++) pay[i] = in.nextInt();
        System.out.println(bestPay(need, pay));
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
