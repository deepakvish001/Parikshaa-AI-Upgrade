import java.io.*;
import java.util.*;

public class Main {
    static long bestRun(int[] profit) {
        long low = -1000000000000000000L;
        long plain = low, used = low, best = low;
        for (long p : profit) {
            used = Math.max(2 * p, Math.max(plain + 2 * p, used + p));
            plain = Math.max(p, plain + p);
            best = Math.max(best, Math.max(plain, used));  // viz: day
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] profit = new int[n];
        for (int i = 0; i < n; i++) profit[i] = in.nextInt();
        System.out.println(bestRun(profit));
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
