import java.io.*;
import java.util.*;

public class Main {
    static long slide(int[] q, int[] ends, long[] v, int i, int width) {
        while (ends[1] > ends[0] && v[q[ends[1] - 1]] >= v[i - 1]) ends[1]--;
        q[ends[1]++] = i - 1;
        if (q[ends[0]] < i - width) ends[0]++;
        return v[q[ends[0]]];
    }

    static long cheapestDrive(int[] fee, int k, int m) {
        int n = fee.length;
        long big = 1000000000000L;
        long[] free = new long[n + 1];
        long[] used = new long[n + 1];
        for (int i = 0; i <= n; i++) {
            free[i] = big;
            used[i] = big;
        }
        free[0] = 0;
        int[] near = new int[n], late = new int[n], far = new int[n];
        int[] nearEnds = new int[2], lateEnds = new int[2], farEnds = new int[2];
        for (int i = 1; i <= n; i++) {
            long a = slide(near, nearEnds, free, i, k);
            long b = slide(late, lateEnds, used, i, k);
            long c = slide(far, farEnds, free, i, m);
            if (fee[i - 1] >= 0) {
                free[i] = Math.min(big, a + fee[i - 1]);
                used[i] = Math.min(big, Math.min(b, c) + fee[i - 1]);  // viz: stop
            }
        }
        long result = Math.min(free[n], used[n]);
        return result >= big ? -1 : result;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        int m = in.nextInt();
        int[] fee = new int[n];
        for (int i = 0; i < n; i++) fee[i] = in.nextInt();
        System.out.println(cheapestDrive(fee, k, m));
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
