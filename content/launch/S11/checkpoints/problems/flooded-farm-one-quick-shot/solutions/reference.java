import java.io.*;
import java.util.*;

public class Main {
    // Return the largest total of health points.
    static long mostSaved(int T, int[] t, int[] v, int[] d) {
        int n = t.length;
        Integer[] order = new Integer[n];
        for (int i = 0; i < n; i++) order[i] = i;
        Arrays.sort(order, (a, b) -> Long.compare((long) t[a] * d[b], (long) t[b] * d[a]));
        long low = -1000000000000000000L;
        long[] plain = new long[T + 1], shot = new long[T + 1];
        Arrays.fill(plain, low);
        Arrays.fill(shot, low);
        plain[0] = 0;
        for (int i : order) {
            for (int x = T; x >= 0; x--) {
                shot[x] = Math.max(shot[x], plain[x] + v[i]);  // viz: shot
                if (x >= t[i]) {
                    long gain = v[i] - (long) d[i] * x;
                    shot[x] = Math.max(shot[x], shot[x - t[i]] + gain);
                    plain[x] = Math.max(plain[x], plain[x - t[i]] + gain);
                }
            }
        }
        long best = 0;
        for (int x = 0; x <= T; x++) best = Math.max(best, Math.max(plain[x], shot[x]));
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), T = in.nextInt();
        int[] t = new int[n], v = new int[n], d = new int[n];
        for (int i = 0; i < n; i++) {
            t[i] = in.nextInt();
            v[i] = in.nextInt();
            d[i] = in.nextInt();
        }
        System.out.println(mostSaved(T, t, v, d));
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
