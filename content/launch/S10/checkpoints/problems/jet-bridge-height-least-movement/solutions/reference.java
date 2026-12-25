import java.io.*;
import java.util.*;

public class Main {
    // low[i], high[i] is the allowed range of aircraft i, in order.
    static long leastMovement(int[] low, int[] high) {
        int bottom = low[0], top = high[0];
        long power = 0;
        for (int i = 0; i < low.length; i++) {
            int l = low[i], r = high[i];
            if (l > top) {
                power += l - top;
                bottom = top = l;
            } else if (r < bottom) {
                power += bottom - r;
                bottom = top = r;
            } else {
                bottom = Math.max(bottom, l); top = Math.min(top, r);  // viz: cut
            }
            long seen = power;  // viz: air
        }
        return power;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] low = new int[n], high = new int[n];
        for (int i = 0; i < n; i++) {
            low[i] = in.nextInt();
            high[i] = in.nextInt();
        }
        System.out.println(leastMovement(low, high));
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
