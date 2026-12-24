import java.io.*;
import java.util.*;

public class Main {
    static long cheapestBoat(int[] fee, int k) {
        int n = fee.length;
        long big = 1000000000000L;
        long[] even = new long[n + 1];
        long[] odd = new long[n + 1];
        for (int i = 0; i <= n; i++) {
            even[i] = big;
            odd[i] = big;
        }
        even[0] = 0;
        for (int i = 1; i <= n; i++) {
            for (int j = Math.max(0, i - k); j < i; j++) {
                even[i] = Math.min(even[i], odd[j] + fee[i - 1]);
                odd[i] = Math.min(odd[i], even[j] + fee[i - 1]);  // viz: ghat
            }
        }
        return even[n] >= big ? -1 : even[n];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        int[] fee = new int[n];
        for (int i = 0; i < n; i++) fee[i] = in.nextInt();
        System.out.println(cheapestBoat(fee, k));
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
