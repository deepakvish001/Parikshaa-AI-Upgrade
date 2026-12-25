import java.io.*;
import java.util.*;

public class Main {
    // Return the smallest total loss with at most one boat on the side crane.
    static long leastLoss(long d, int[] t, int[] w) {
        int[][] boats = new int[t.length][];
        long later = 0;
        for (int i = 0; i < t.length; i++) {
            boats[i] = new int[] {t[i], w[i]};
            later += w[i];
        }
        Arrays.sort(boats, (p, q) -> Integer.compare(p[0] * q[1], q[0] * p[1]));
        long clock = 0, total = 0, best = 0;
        for (int[] b : boats) {
            long need = b[0], rate = b[1];
            clock += need;
            later -= rate;
            total += rate * clock;
            long gain = rate * clock + need * later - rate * (need + d);  // viz: boat
            if (gain > best) {
                best = gain;  // viz: better
            }
        }
        return total - best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long d = in.nextLong();
        int[] t = new int[n];
        int[] w = new int[n];
        for (int i = 0; i < n; i++) {
            t[i] = in.nextInt();
            w[i] = in.nextInt();
        }
        System.out.println(leastLoss(d, t, w));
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
