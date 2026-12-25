import java.io.*;
import java.util.*;

public class Main {
    static long leastSteam(long start, long[] pos, long[] loss) {
        int n = pos.length;
        long[] total = new long[n + 1];
        for (int i = 0; i < n; i++) total[i + 1] = total[i] + loss[i];
        long whole = total[n];
        long[] left = new long[n];
        java.util.Arrays.fill(left, 1000000000000000000L);
        int after = 0;
        while (after < n && pos[after] < start) after++;
        int from = after < n && pos[after] == start ? after : after - 1;
        for (int i = from; i <= after; i++)
            if (i >= 0 && i < n) left[i] = (Math.abs(pos[i] - start) + 1) * whole;
        long[] right = left.clone();
        for (int size = 2; size <= n; size++) {
            for (int i = 0; i + size <= n; i++) {
                int j = i + size - 1;
                long rest = whole - (total[j + 1] - total[i + 1]);
                long nl = Math.min(left[i + 1] + (pos[i + 1] - pos[i] + 1) * rest, right[i + 1] + (pos[j] - pos[i] + 1) * rest);
                rest = whole - (total[j] - total[i]);
                long nr = Math.min(right[i] + (pos[j] - pos[j - 1] + 1) * rest, left[i] + (pos[j] - pos[i] + 1) * rest);
                left[i] = nl;
                right[i] = nr;  // viz: block
            }
        }
        return Math.min(left[0], right[0]);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long start = in.nextLong();
        long[] pos = new long[n], loss = new long[n];
        for (int i = 0; i < n; i++) {
            pos[i] = in.nextLong();
            loss[i] = in.nextLong();
        }
        System.out.println(leastSteam(start, pos, loss));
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
