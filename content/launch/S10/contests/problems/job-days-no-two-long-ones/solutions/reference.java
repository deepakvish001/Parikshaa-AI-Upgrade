import java.io.*;
import java.util.*;

public class Main {
    // h[i] is the hours of job i + 1. Return the number of plans modulo 10^9 + 7.
    static int countPlans(int H, int R, int[] h) {
        final long M = 1000000007L;
        int n = h.length;
        long[] before = new long[n + 1], every = new long[n + 2], calm = new long[n + 2];
        for (int i = 0; i < n; i++) before[i + 1] = before[i] + h[i];
        every[1] = 1;
        calm[1] = 1;
        int low = 0, mid = 0;
        long normal = 1, lng = 0;
        for (int i = 1; i <= n; i++) {
            while (before[i] - before[low] > R) low++;
            while (before[i] - before[mid] > H) mid++;
            normal = (every[i] - every[mid] + M) % M;
            lng = (calm[mid] - calm[low] + M) % M;
            every[i + 1] = (every[i] + normal + lng) % M;
            calm[i + 1] = (calm[i] + normal) % M;  // viz: day
        }
        return (int) ((normal + lng) % M);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), H = in.nextInt(), R = in.nextInt();
        int[] h = new int[n];
        for (int i = 0; i < n; i++) h[i] = in.nextInt();
        System.out.println(countPlans(H, R, h));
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
