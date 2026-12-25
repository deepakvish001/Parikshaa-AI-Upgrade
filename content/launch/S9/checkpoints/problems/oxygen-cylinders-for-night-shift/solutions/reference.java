import java.io.*;
import java.util.*;

public class Main {
    static boolean fits(long[] total, long size, int k, int g) {
        int n = total.length - 1, far = n + 1;
        int[] used = new int[n + 1], window = new int[n + 1];
        Arrays.fill(used, far);
        used[0] = 0;
        int head = 0, tail = 0, low = 0;
        for (int end = g; end <= n; end++) {
            int start = end - g;
            if (used[start] < far) {
                while (tail > head && used[window[tail - 1]] >= used[start]) tail--;
                window[tail++] = start;
            }
            while (total[end] - total[low] > size) low++;
            while (tail > head && window[head] < low) head++;
            if (tail > head) used[end] = used[window[head]] + 1;
        }
        return used[n] <= k;
    }

    // Return the smallest size such that the hours split into at most k blocks of at least g hours each.
    static long smallestCylinder(int[] need, int k, int g) {
        long[] total = new long[need.length + 1];
        for (int i = 0; i < need.length; i++) total[i + 1] = total[i] + need[i];
        long low = 0, high = total[need.length];
        while (high - low > 1) {
            long mid = (low + high) / 2;
            if (fits(total, mid, k, g)) high = mid;  // viz: try
            else low = mid;
        }
        return high;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt(), g = in.nextInt();
        int[] need = new int[n];
        for (int i = 0; i < n; i++) need[i] = in.nextInt();
        System.out.println(smallestCylinder(need, k, g));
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
