import java.io.*;
import java.util.*;

public class Main {
    // Return the number of pairs that can share a bill.
    static long countPairs(int[] t, int[] f, int m, int w) {
        int n = t.length;
        long[] rides = new long[n];
        for (int i = 0; i < n; i++) rides[i] = t[i] * 1000000L + f[i];
        Arrays.sort(rides);
        int[] seen = new int[m];
        int left = 0;
        long total = 0;
        for (long ride : rides) {
            long minute = ride / 1000000L;
            int fare = (int) (ride % 1000000L);
            while (rides[left] / 1000000L < minute - w) {
                seen[(int) (rides[left] % 1000000L) % m]--;
                left++;
            }
            int need = (m - fare % m) % m;
            total += seen[need];  // viz: match
            seen[fare % m]++;
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), w = in.nextInt();
        int[] t = new int[n];
        int[] f = new int[n];
        for (int i = 0; i < n; i++) t[i] = in.nextInt();
        for (int i = 0; i < n; i++) f[i] = in.nextInt();
        System.out.println(countPairs(t, f, m, w));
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
