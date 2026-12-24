import java.io.*;
import java.util.*;

public class Main {
    static int bestBalance(int[] pay, int[] penalty, int[] rest) {
        int n = pay.length;
        int[] best = new int[n + 1];
        for (int i = n - 1; i >= 0; i--) {
            int take = pay[i] + best[Math.min(n, i + rest[i] + 1)];
            best[i] = Math.max(take, best[i + 1] - penalty[i]);  // viz: day
        }
        return best[0];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] pay = new int[n];
        int[] penalty = new int[n];
        int[] rest = new int[n];
        for (int i = 0; i < n; i++) {
            pay[i] = in.nextInt();
            penalty[i] = in.nextInt();
            rest[i] = in.nextInt();
        }
        System.out.println(bestBalance(pay, penalty, rest));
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
