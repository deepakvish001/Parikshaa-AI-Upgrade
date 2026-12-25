import java.io.*;
import java.util.*;

public class Main {
    // Return {most rockets heard, smallest post that hears that many}.
    static long[] bestPost(int n, long R, long[] x, long[] y) {
        long[] left = new long[n], right = new long[n];
        int m = 0;
        for (int i = 0; i < n; i++) {
            long rest = R * R - y[i] * y[i];
            if (rest < 0) continue;
            long w = (long) Math.sqrt((double) rest);
            while (w * w > rest) w--;
            while ((w + 1) * (w + 1) <= rest) w++;
            left[m] = x[i] - w;
            right[m] = x[i] + w;
            m++;
        }
        Arrays.sort(left, 0, m);
        Arrays.sort(right, 0, m);
        int best = 0, gone = 0;
        long post = 0;
        for (int k = 0; k < m; k++) {
            while (right[gone] < left[k]) gone++;
            int heard = k + 1 - gone;  // viz: open
            if (heard > best) {
                best = heard;
                post = left[k];
            }
        }
        return new long[] {best, post};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long R = in.nextLong();
        long[] x = new long[n], y = new long[n];
        for (int i = 0; i < n; i++) {
            x[i] = in.nextLong();
            y[i] = in.nextLong();
        }
        long[] answer = bestPost(n, R, x, y);
        System.out.println(answer[0] + " " + answer[1]);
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
