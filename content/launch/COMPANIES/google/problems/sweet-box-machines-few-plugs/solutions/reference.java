import java.io.*;
import java.util.*;

public class Main {
    // machines[i] = {t, b, r}. Return the smallest number of minutes.
    static long minMinutes(int k, long total, long[][] machines) {
        long[] counts = new long[machines.length];
        long low = 0;
        long high = total * machines[0][0] + total / machines[0][1] * machines[0][2];
        while (low < high) {
            long mid = (low + high) / 2;
            long got = packed(mid, k, total, machines, counts);  // viz: try
            if (got >= total) high = mid;
            else low = mid + 1;
        }
        return low;
    }
    static long packed(long minutes, int k, long total, long[][] machines, long[] counts) {
        for (int i = 0; i < machines.length; i++) {
            long t = machines[i][0], b = machines[i][1], r = machines[i][2];
            long round = b * t + r;
            long boxes = minutes / round * b + Math.min(b, minutes % round / t);
            counts[i] = Math.min(total, boxes);
        }
        Arrays.sort(counts);
        long sum = 0;
        for (int i = counts.length - 1; i >= counts.length - k; i--) sum += counts[i];
        return sum;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        long total = in.nextLong();
        long[][] machines = new long[n][3];
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < 3; j++) machines[i][j] = in.nextLong();
        }
        System.out.println(minMinutes(k, total, machines));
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
