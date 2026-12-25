import java.io.*;
import java.util.*;

public class Main {
    // Item i is there from day a[i] to day b[i]. Return {fewest visit days, number of such sets}.
    static long[] planVisits(int[] a, int[] b) {
        long mod = 1000000007;
        int end = 0;
        for (int t : b) end = Math.max(end, t);
        end++;
        int[] start = new int[end + 1], fewest = new int[end + 1];
        for (int i = 0; i < a.length; i++) start[b[i]] = Math.max(start[b[i]], a[i]);
        long[] total = new long[end + 2];
        total[1] = 1;
        int low = 0, stop = 0;
        long ways = 0;
        for (int y = 1; y <= end; y++) {
            low = Math.max(low, start[y - 1]);
            int least = fewest[low];
            while (stop < y && fewest[stop] <= least) stop++;
            fewest[y] = least + 1;
            ways = (total[stop] - total[low] + mod) % mod;  // viz: day
            total[y + 1] = (total[y] + ways) % mod;
        }
        return new long[] {fewest[end] - 1, ways};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n], b = new int[n];
        for (int i = 0; i < n; i++) {
            a[i] = in.nextInt();
            b[i] = in.nextInt();
        }
        long[] answer = planVisits(a, b);
        System.out.println(answer[0] + " " + answer[1]);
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
