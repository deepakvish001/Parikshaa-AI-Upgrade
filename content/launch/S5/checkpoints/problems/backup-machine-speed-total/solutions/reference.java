import java.io.*;
import java.util.*;

public class Main {
    // Return the sum of backup speeds over all blocks.
    static long backupTotal(int[] speed) {
        int n = speed.length;
        int[] left = new int[n + 2], right = new int[n + 2];
        for (int i = 0; i < n + 2; i++) {
            left[i] = i - 1;
            right[i] = i + 1;
        }
        long[] order = new long[n];
        for (int i = 1; i <= n; i++) order[i - 1] = speed[i - 1] * 1000000L + i;
        Arrays.sort(order);
        long total = 0;
        for (long key : order) {
            int x = (int) ((key - 1) % 1000000) + 1;
            int a = left[x], b = right[x];
            long blocks = 0;
            if (a >= 1) blocks += (long) (a - left[a]) * (b - x);
            if (b <= n) blocks += (long) (right[b] - b) * (x - a);
            total += blocks * speed[x - 1];  // viz: count
            right[a] = b;
            left[b] = a;
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] speed = new int[n];
        for (int i = 0; i < n; i++) speed[i] = in.nextInt();
        System.out.println(backupTotal(speed));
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
