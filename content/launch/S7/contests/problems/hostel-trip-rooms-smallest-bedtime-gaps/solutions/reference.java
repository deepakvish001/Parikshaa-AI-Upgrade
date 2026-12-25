import java.io.*;
import java.util.*;

public class Main {
    // a[i] is the sleeping time of the student at place i. Return the smallest total, or -1.
    static long tripRooms(long[] a) {
        int n = a.length;
        long far = Long.MAX_VALUE / 4;
        long[] best = new long[n + 1];
        Arrays.fill(best, far);
        best[0] = 0;
        for (int i = 2; i <= n; i++) {
            long x = a[i - 1], y = a[i - 2];
            best[i] = best[i - 2] + Math.abs(x - y);  // viz: pair
            if (i >= 3) {
                long z = a[i - 3];
                best[i] = Math.min(best[i], best[i - 3] + Math.max(x, Math.max(y, z)) - Math.min(x, Math.min(y, z)));  // viz: room
            }
        }
        return best[n] < far ? best[n] : -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        System.out.println(tripRooms(a));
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
