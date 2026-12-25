import java.io.*;
import java.util.*;

public class Main {
    // Return the smallest sum of |b_i - a_i| with -D <= b_{i+1} - b_i <= U.
    static long leastError(long[] a, long U, long D) {
        PriorityQueue<Long> low = new PriorityQueue<>(Collections.reverseOrder());
        PriorityQueue<Long> high = new PriorityQueue<>();
        low.add(a[0]);
        high.add(a[0]);
        long shiftLow = 0, shiftHigh = 0, error = 0;
        for (int i = 1; i < a.length; i++) {
            long x = a[i];
            shiftLow -= D;
            shiftHigh += U;
            long left = low.peek() + shiftLow, right = high.peek() + shiftHigh;
            if (x < left) {
                error += left - x;
                low.add(x - shiftLow);
                low.add(x - shiftLow);
                long moved = low.poll() + shiftLow;
                high.add(moved - shiftHigh);  // viz: below
            } else if (x > right) {
                error += x - right;
                high.add(x - shiftHigh);
                high.add(x - shiftHigh);
                long moved = high.poll() + shiftHigh;
                low.add(moved - shiftLow);  // viz: above
            } else {
                low.add(x - shiftLow);
                high.add(x - shiftHigh);  // viz: inside
            }
        }
        return error;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long U = in.nextLong(), D = in.nextLong();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        System.out.println(leastError(a, U, D));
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
