import java.io.*;
import java.util.*;

public class Main {
    // Return the number of pairs that follow both rules.
    static long countRoomPairs(int k, int m, int[] a) {
        HashMap<Long, Integer> seen = new HashMap<>();
        long total = 0;
        for (int x : a) {
            long want = (long) ((k - x % k) % k) * 1000000007L + x % m;
            total += seen.getOrDefault(want, 0);  // viz: ask
            long own = (long) (x % k) * 1000000007L + x % m;
            seen.merge(own, 1, Integer::sum);
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt(), m = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(countRoomPairs(k, m, a));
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
