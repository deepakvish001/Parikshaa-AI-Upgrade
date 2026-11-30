import java.io.*;
import java.util.*;

public class Main {
    static int n;
    static long[] a, suffixSum;

    // Stalls 0..i-1 are decided; need = how much footfall is still missing to reach S.
    static long countWays(int i, long need) {
        // Pruning: even taking every stall from i on (neighbours too) cannot reach S.
        if (need > suffixSum[i]) {
            return 0;  // viz: prune
        }
        // Base case: no stall is left (i is n, or n + 1 after picking the last stall).
        if (i >= n) {
            long ok = need <= 0 ? 1 : 0;
            return ok;  // viz: leaf
        }
        long skip = countWays(i + 1, need);         // stall i gets no show
        long pick = countWays(i + 2, need - a[i]);  // stall i gets a show, so stall i + 1 cannot
        long total = skip + pick;  // viz: combine
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        n = in.nextInt();
        long s = in.nextLong();
        a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        // suffixSum[i] = a[i] + ... + a[n - 1]; two extra zeros because a pick at n - 1 jumps to n + 1.
        suffixSum = new long[n + 2];
        for (int i = n - 1; i >= 0; i--) suffixSum[i] = suffixSum[i + 1] + a[i];
        System.out.println(countWays(0, s));
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
