import java.io.*;
import java.util.*;

public class Main {
    static long middleOf(long rods, long K, long T) {
        return rods * (T / K) + rods * (T % K) / K;
    }

    // len[i] and price[i] for i = 0..n-1. Return the smallest total price or -1.
    static long cheapestString(int n, long K, long T, int[] len, int[] price) {
        final long INF = 1L << 60;
        int low = len[0], high = len[0];
        for (int a : len) {
            low = Math.min(low, a);
            high = Math.max(high, a);
        }
        int D = high - low;
        T -= K * low;  // from now on a rod counts only its metres above the shortest one
        if (T < 0 || T > K * D) return -1;
        long[] one = new long[D + 1];
        Arrays.fill(one, INF);
        for (int i = 0; i < n; i++) one[len[i] - low] = Math.min(one[len[i] - low], price[i]);
        int R = D + 1;  // best[j] is the price of `rods` rods with the total middle - R + j
        long[] best = new long[2 * R + 1];
        Arrays.fill(best, INF);
        best[R] = 0;
        long rods = 0;
        int top = 63 - Long.numberOfLeadingZeros(K);
        for (int bit = top; bit >= 0; bit--) {
            // two halves with the places i and t - i
            long[] grown = new long[2 * R + 1];
            int shift = (int) (middleOf(2 * rods, K, T) - 2 * middleOf(rods, K, T)) + R;
            for (int j = 0; j <= 2 * R; j++) {
                int t = shift + j;
                long least = INF;
                for (int i = Math.max(0, t - 2 * R); i <= t / 2; i++) least = Math.min(least, best[i] + best[t - i]);
                grown[j] = least;
            }
            rods *= 2;
            if ((K >> bit & 1) == 1) {
                // the rod is x metres long: it comes from the place u - x
                long[] more = new long[2 * R + 1];
                shift = (int) (middleOf(rods + 1, K, T) - middleOf(rods, K, T));
                for (int j = 0; j <= 2 * R; j++) {
                    int u = shift + j;
                    long least = INF;
                    for (int x = Math.max(0, u - 2 * R); x <= Math.min(D, u); x++) least = Math.min(least, grown[u - x] + one[x]);
                    more[j] = least;
                }
                grown = more;
                rods++;
            }
            best = grown;  // viz: digit
        }
        return best[R] < INF ? best[R] : -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long K = in.nextLong(), T = in.nextLong();
        int[] len = new int[n], price = new int[n];
        for (int i = 0; i < n; i++) {
            len[i] = in.nextInt();
            price[i] = in.nextInt();
        }
        System.out.println(cheapestString(n, K, T, len, price));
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
