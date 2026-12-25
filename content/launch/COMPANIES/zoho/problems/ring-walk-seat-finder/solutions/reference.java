import java.io.*;
import java.util.*;

public class Main {
    // Return {row, column} of ticket k, counted from 1.
    static long[] findSeat(long R, long C, long k) {
        long low = 0, high = (Math.min(R, C) - 1) / 2;
        while (low < high) {
            long mid = (low + high + 1) / 2;
            if (R * C - (R - 2 * mid) * (C - 2 * mid) < k) low = mid;
            else high = mid - 1;
        }
        long d = low, h = R - 2 * d, w = C - 2 * d;
        long t = k - (R * C - h * w) - 1;  // viz: ring
        if (h == 1) return new long[] {d + 1, d + t + 1};
        if (w == 1) return new long[] {d + t + 1, d + 1};
        boolean turned = d % 2 == 1;
        if (turned) {
            long s = h;
            h = w;
            w = s;
        }
        long r, c;
        if (t < w) {
            r = 0;
            c = t;
        } else if (t < w + h - 1) {
            r = t - w + 1;
            c = w - 1;
        } else if (t < 2 * w + h - 2) {
            r = h - 1;
            c = 2 * w + h - 3 - t;
        } else {
            r = 2 * w + 2 * h - 4 - t;
            c = 0;
        }
        if (turned) return new long[] {d + c + 1, d + r + 1};
        return new long[] {d + r + 1, d + c + 1};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long R = in.nextLong();
        long C = in.nextLong();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            long[] seat = findSeat(R, C, in.nextLong());
            out.append(seat[0]).append(' ').append(seat[1]).append('\n');
        }
        System.out.print(out);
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
