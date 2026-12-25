import java.io.*;
import java.util.*;

public class Main {
    static int[] tree;

    static void add(int at) {
        for (at++; at < tree.length; at += at & -at) tree[at]++;
    }

    static int upTo(int at) {
        int total = 0;
        for (at++; at > 0; at -= at & -at) total += tree[at];
        return total;
    }

    static long beeps(long t, long fixed, int length, long[] speed, int[] start) {
        Arrays.fill(tree, 0);
        long total = fixed, laps = 0;
        for (int j = 0; j < speed.length; j++) {
            long place = start[j] + speed[j] * t;
            long q = place / length;
            int r = (int) (place % length);
            total += j * q - laps - (j - upTo(r));
            add(r);
            laps += q;
        }
        return total;
    }

    // x[i] is the start position, v[i] the speed, length the track length. Return the second, or -1.
    static long kthBeep(int n, int length, long k, int[] x, int[] v) {
        int slow = v[0], fast = v[0];
        for (int s : v) {
            slow = Math.min(slow, s);
            fast = Math.max(fast, s);
        }
        if (slow == fast) return -1;
        long[] keys = new long[n];
        for (int i = 0; i < n; i++) keys[i] = (long) (v[i] - slow) * 1000000 + x[i];
        Arrays.sort(keys);
        long[] speed = new long[n];
        int[] start = new int[n];
        for (int i = 0; i < n; i++) {
            speed[i] = keys[i] / 1000000;
            start[i] = (int) (keys[i] % 1000000);
        }
        tree = new int[length + 1];
        long fixed = 0;
        for (int j = 0; j < n; j++) {
            fixed += j - upTo(start[j]);
            add(start[j]);
        }
        long low = 0, high = k * length / (fast - slow) + 1;
        while (high - low > 1) {
            long mid = (low + high) / 2;
            if (beeps(mid, fixed, length, speed, start) >= k) {  // viz: probe
                high = mid;
            } else {
                low = mid;
            }
        }
        return high;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), length = in.nextInt();
        long k = in.nextLong();
        int[] x = new int[n], v = new int[n];
        for (int i = 0; i < n; i++) x[i] = in.nextInt();
        for (int i = 0; i < n; i++) v[i] = in.nextInt();
        System.out.println(kthBeep(n, length, k, x, v));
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
