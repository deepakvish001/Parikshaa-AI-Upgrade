import java.io.*;
import java.util.*;

public class Main {
    static long gcd(long a, long b) {
        while (b != 0) {
            long t = a % b;
            a = b;
            b = t;
        }
        return a;
    }

    // masts[i] is {x, y, h}. Return how many tops are seen from (0, 0).
    static int visibleTops(long[][] masts) {
        long[][] rays = new long[masts.length][];
        for (int i = 0; i < masts.length; i++) {
            long g = gcd(Math.abs(masts[i][0]), Math.abs(masts[i][1]));
            rays[i] = new long[] {masts[i][0] / g, masts[i][1] / g, g, masts[i][2]};
        }
        Arrays.sort(rays, (a, b) -> {
            if (a[0] != b[0]) return Long.compare(a[0], b[0]);
            if (a[1] != b[1]) return Long.compare(a[1], b[1]);
            return Long.compare(a[2], b[2]);
        });
        int seen = 0;
        long bestH = 0, bestG = 1;
        for (int i = 0; i < rays.length; i++) {
            if (i == 0 || rays[i][0] != rays[i - 1][0] || rays[i][1] != rays[i - 1][1]) {
                bestH = 0;
                bestG = 1;
            }
            if (rays[i][3] * bestG > bestH * rays[i][2]) {  // viz: look
                seen++;
                bestH = rays[i][3];
                bestG = rays[i][2];
            }
        }
        return seen;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[][] masts = new long[n][3];
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < 3; j++) masts[i][j] = in.nextLong();
        }
        System.out.println(visibleTops(masts));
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
