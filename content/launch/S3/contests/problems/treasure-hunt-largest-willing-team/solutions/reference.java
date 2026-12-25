import java.io.*;
import java.util.*;

public class Main {
    static int biggestTeam(int[] lo, int[] hi) {
        int n = lo.length;
        int[] change = new int[n + 2];
        for (int i = 0; i < n; i++) {
            if (lo[i] <= n) {
                change[lo[i]]++;
                change[Math.min(hi[i], n) + 1]--;
            }
        }
        int willing = 0, best = 0;
        for (int k = 1; k <= n; k++) {
            willing += change[k];  // viz: size
            if (willing >= k) best = k;
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] lo = new int[n], hi = new int[n];
        for (int i = 0; i < n; i++) {
            lo[i] = in.nextInt();
            hi[i] = in.nextInt();
        }
        System.out.println(biggestTeam(lo, hi));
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
