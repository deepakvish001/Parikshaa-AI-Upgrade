import java.io.*;
import java.util.*;

public class Main {
    static int[] trips, queue;

    static boolean possible(int[] pre, int k, int a, int b, int limit) {
        int n = pre.length - 1, none = n + 1;
        Arrays.fill(trips, none);
        trips[0] = 0;
        int head = 0, tail = 0, light = 0;
        for (int i = 1; i <= n; i++) {
            int j = i - a;
            if (j >= 0 && trips[j] < none) {
                while (tail > head && trips[queue[tail - 1]] >= trips[j]) tail--;
                queue[tail++] = j;
            }
            while (pre[i] - pre[light] > limit) light++;
            int low = Math.max(light, i - b);
            while (tail > head && queue[head] < low) head++;
            if (tail > head) trips[i] = trips[queue[head]] + 1;
        }
        return trips[n] <= k;
    }

    // w holds n weights. Return the smallest strain or -1.
    static int lightestLimit(int n, int k, int a, int b, int[] w) {
        int[] pre = new int[n + 1];
        for (int i = 0; i < n; i++) pre[i + 1] = pre[i] + w[i];
        trips = new int[n + 1];
        queue = new int[n + 1];
        if (!possible(pre, k, a, b, pre[n])) return -1;
        int lo = 1, hi = pre[n];
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (possible(pre, k, a, b, mid)) hi = mid;  // viz: test
            else lo = mid + 1;
        }
        return lo;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        int a = in.nextInt();
        int b = in.nextInt();
        int[] w = new int[n];
        for (int i = 0; i < n; i++) w[i] = in.nextInt();
        System.out.println(lightestLimit(n, k, a, b, w));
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
