import java.io.*;
import java.util.*;

public class Main {
    static long bestSum(int k, int[] a) {
        long[] best = new long[k];
        Arrays.fill(best, -1);
        best[0] = 0;
        for (int x : a) {
            long[] next = best.clone();
            for (long total : best) {
                if (total < 0) continue;
                long s = total + x;
                int r = (int) (s % k);
                if (s > next[r]) next[r] = s;
            }
            best = next;  // viz: take
        }
        return best[0];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(bestSum(k, a));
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
