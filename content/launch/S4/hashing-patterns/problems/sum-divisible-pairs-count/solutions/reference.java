import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long k = in.nextLong();
        long[] s = new long[n];
        for (int i = 0; i < n; i++) s[i] = in.nextLong();
        // cnt.get(r) = how many earlier players have a score change with remainder r (0 <= r < k).
        // k can be 10^9, so a map, not an array of size k.
        HashMap<Long, Integer> cnt = new HashMap<>(2 * n + 1);
        long pairs = 0;  // up to n * (n - 1) / 2, about 2 * 10^10
        for (int j = 0; j < n; j++) {
            // In Java -1 % 4 is -1; Math.floorMod gives 3, always in 0..k-1.
            long r = Math.floorMod(s[j], k);
            // The partner remainder: (r + need) % k == 0. For r = 0 it is 0, not k.
            long need = (k - r) % k;
            long c = cnt.getOrDefault(need, 0);
            // Count first (pairs with earlier players only), then add this player.
            pairs += c;  // viz: count
            cnt.merge(r, 1, Integer::sum);
        }
        System.out.println(pairs);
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
