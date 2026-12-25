import java.io.*;
import java.util.*;

public class Main {
    // the walk from gate i to gate j is late at time t when need[i] + t < value[j]
    static boolean late(long t, long[] value, long[] need, int from, int to, int step, int[] window) {
        int head = 0, tail = 0;
        for (int i = from; i != to; i += step) {
            while (tail > head && value[window[tail - 1]] <= value[i]) tail--;
            window[tail++] = i;
            if ((long) (i - window[head]) * step > t) head++;
            if (value[window[head]] > need[i] + t) return true;
        }
        return false;
    }

    // c[i] is the number of pawns in tray i + 1. Return the number of seconds.
    static long secondsToRest(long s, int[] c) {
        int n = c.length;
        long[] room = new long[n + 1], have = new long[n + 1];
        for (int i = 0; i < n; i++) {
            room[i + 1] = room[i] + s - c[i];
            have[i + 1] = have[i] + c[i];
        }
        long[] left = new long[n], right = new long[n], needLeft = new long[n], needRight = new long[n];
        for (int i = 0; i < n; i++) {
            long goal = Math.min(room[i], have[n] - have[i]);
            left[i] = room[i] - i;
            right[i] = i - have[i];
            needLeft[i] = left[i] - goal;
            needRight[i] = right[i] - goal;
        }
        long far = 0, top = Long.MIN_VALUE / 2;
        for (int i = 1; i < n; i++) {
            top = Math.max(top, left[i]);
            far = Math.max(far, top - needLeft[i]);  // viz: gate
        }
        top = Long.MIN_VALUE / 2;
        for (int i = n - 1; i > 0; i--) {
            top = Math.max(top, right[i]);
            far = Math.max(far, top - needRight[i]);
        }
        if (far >= n) return far;
        int[] window = new int[n + 1];
        long low = 0, high = far;
        while (low < high) {
            long mid = (low + high) / 2;
            boolean bad = late(mid, left, needLeft, 1, n, 1, window) || late(mid, right, needRight, n - 1, 0, -1, window);
            if (bad) low = mid + 1;
            else high = mid;
        }
        return low;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long s = in.nextLong();
        int[] c = new int[n];
        for (int i = 0; i < n; i++) c[i] = in.nextInt();
        System.out.println(secondsToRest(s, c));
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
