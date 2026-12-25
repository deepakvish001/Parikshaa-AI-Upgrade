import java.io.*;
import java.util.*;

public class Main {
    // heaps: mangoes in each heap. Return the most money for exactly k sales.
    static long mostMoney(int[] heaps, long k) {
        int n = heaps.length;
        int[] up = heaps.clone();
        Arrays.sort(up);
        long money = 0;
        for (int i = 0; i < n; i++) {
            long count = i + 1, high = up[n - 1 - i], low = i + 1 < n ? up[n - 2 - i] : 0;
            long block = count * (high - low);
            if (block <= k) {
                money += block * (high + low + 1) / 2;  // viz: full
                k -= block;
            } else {
                long full = k / count, rest = k % count;
                money += count * full * (2 * high - full + 1) / 2 + rest * (high - full);  // viz: part
                break;
            }
        }
        return money;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long k = in.nextLong();
        int[] heaps = new int[n];
        for (int i = 0; i < n; i++) heaps[i] = in.nextInt();
        System.out.println(mostMoney(heaps, k));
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
