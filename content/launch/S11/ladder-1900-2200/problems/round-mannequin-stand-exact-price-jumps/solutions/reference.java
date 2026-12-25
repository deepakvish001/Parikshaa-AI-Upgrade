import java.io.*;
import java.util.*;

public class Main {
    // Return the ranks around the circle, starting with 1, or an empty array if impossible.
    static int[] arrangeStand(int n, long s) {
        if (s % 2 != 0 || s < 2L * n - 2 || s > 2L * (n / 2) * ((n + 1) / 2)) return new int[0];
        long half = s / 2;
        int t = 1;
        while (t + 1 <= n / 2 && n - 1 + (long) t * t <= half) t++;
        long extra = half + (long) t * (t + 1) / 2 - n;
        int[] peaks = new int[t - 1];
        for (int i = 0; i < t - 1; i++) {
            peaks[i] = t + 1 + i;
            extra -= peaks[i];
        }
        long room = n - 2 * t;
        for (int i = t - 2; i >= 0; i--) {
            long step = Math.min(room, extra);
            peaks[i] += (int) step;  // viz: peak
            extra -= step;
        }
        boolean[] chosen = new boolean[n + 1];
        for (int p : peaks) chosen[p] = true;
        int[] order = new int[n];
        int size = 0;
        order[size++] = 1;
        for (int v = t + 1; v < n; v++)
            if (!chosen[v]) order[size++] = v;  // viz: rest
        order[size++] = n;
        for (int i = 0; i < t - 1; i++) {
            order[size++] = i + 2;
            order[size++] = peaks[i];
        }
        return order;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long s = in.nextLong();
        int[] order = arrangeStand(n, s);
        StringBuilder out = new StringBuilder();
        if (order.length == 0) out.append(-1);
        for (int v : order) out.append(v).append(' ');
        System.out.println(out);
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
