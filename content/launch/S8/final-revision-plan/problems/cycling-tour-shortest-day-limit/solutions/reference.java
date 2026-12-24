import java.io.*;
import java.util.*;

public class Main {
    static int daysNeeded(int[] a, int d, long w, long limit) {
        int days = 1;
        long today = 0;
        for (int stretch : a) {
            if (today + stretch > limit) {
                days++;
                today = w;
                if (today + stretch > limit) return d + 1;
            }
            today += stretch;
        }
        return days;
    }

    // Return the smallest daily limit that finishes the tour in at most d days.
    static long smallestLimit(int[] a, int d, long w) {
        long low = 0, high = 0;
        for (int stretch : a) {
            low = Math.max(low, stretch);
            high += stretch;
        }
        while (low < high) {
            long mid = (low + high) / 2;
            int days = daysNeeded(a, d, w, mid);  // viz: try
            if (days <= d) high = mid;
            else low = mid + 1;
        }
        return low;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), d = in.nextInt();
        long w = in.nextLong();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(smallestLimit(a, d, w));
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
