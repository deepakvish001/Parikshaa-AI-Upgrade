import java.io.*;
import java.util.*;

public class Main {
    // Return the number of safe squads modulo 998244353.
    static int countSquads(int[] speed, long limit) {
        final long MOD = 998244353L;
        int[] a = speed.clone();
        Arrays.sort(a);
        int n = a.length;
        long[] power = new long[n];
        power[0] = 1;
        for (int k = 1; k < n; k++) power[k] = power[k - 1] * 2 % MOD;
        int i = 0, j = n - 1;
        long total = 0;
        while (i <= j) {
            if ((long) a[i] + a[j] <= limit) {  // viz: pair
                total = (total + (1L << (j - i)) % MOD) % MOD;
                i++;
            } else {
                j--;
            }
        }
        return (int) total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long limit = in.nextLong();
        int[] speed = new int[n];
        for (int i = 0; i < n; i++) speed[i] = in.nextInt();
        System.out.println(countSquads(speed, limit));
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
