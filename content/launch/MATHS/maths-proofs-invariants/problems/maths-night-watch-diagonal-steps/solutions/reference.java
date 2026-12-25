import java.io.*;
import java.util.*;

public class Main {
    // entry i is (t[i], x[i], y[i]). Return the 1-based number of the first impossible one, or 0.
    static int firstWrong(int n, long[] t, long[] x, long[] y) {
        long lastT = 0, lastX = 0, lastY = 0;
        for (int i = 0; i < n; i++) {
            long d = t[i] - lastT;
            long dx = Math.abs(x[i] - lastX);
            long dy = Math.abs(y[i] - lastY);
            if (dx > d || dy > d || (d - dx) % 2 != 0 || (d - dy) % 2 != 0) return i + 1;  // viz: check
            lastT = t[i];
            lastX = x[i];
            lastY = y[i];
        }
        return 0;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] t = new long[n];
        long[] x = new long[n];
        long[] y = new long[n];
        for (int i = 0; i < n; i++) {
            t[i] = in.nextLong();
            x[i] = in.nextLong();
            y[i] = in.nextLong();
        }
        System.out.println(firstWrong(n, t, x, y));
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
