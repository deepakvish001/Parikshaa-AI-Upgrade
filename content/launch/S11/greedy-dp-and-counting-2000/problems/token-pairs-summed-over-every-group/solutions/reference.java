import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    // Return the number of pairs added over all groups, modulo 1000000007.
    static long totalPairs(int[] x, int gap) {
        Arrays.sort(x);
        long freeWays = 1, freeSum = 0, openWays = 0, openSum = 0;
        long[] bornWays = new long[x.length], bornSum = new long[x.length];
        int old = 0;
        for (int i = 0; i < x.length; i++) {
            while (old < i && x[i] - x[old] > gap) {
                freeWays = (freeWays + bornWays[old]) % MOD;
                freeSum = (freeSum + bornSum[old]) % MOD;
                openWays = (openWays - bornWays[old] + MOD) % MOD;
                openSum = (openSum - bornSum[old] + MOD) % MOD;
                old++;
            }
            bornWays[i] = freeWays;
            bornSum[i] = freeSum;
            long ways = (freeWays + openWays) % MOD;
            long sum = (freeSum + openSum + openWays) % MOD;
            openSum = (openSum + freeSum) % MOD;
            openWays = ways;
            freeWays = ways;
            freeSum = sum;  // viz: take
        }
        return (freeSum + openSum) % MOD;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), gap = in.nextInt();
        int[] x = new int[n];
        for (int i = 0; i < n; i++) x[i] = in.nextInt();
        System.out.println(totalPairs(x, gap));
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
