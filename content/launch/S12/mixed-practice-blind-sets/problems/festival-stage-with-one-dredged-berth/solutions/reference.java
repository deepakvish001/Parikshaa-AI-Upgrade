import java.io.*;
import java.util.*;

public class Main {
    // Return the largest (length * second smallest depth) over runs of 2 or more berths.
    static long biggestStage(int[] d) {
        int n = d.length;
        int[] before = new int[n + 2];
        int[] after = new int[n + 2];
        for (int i = 0; i < n + 2; i++) {
            before[i] = Math.max(0, i - 1);
            after[i] = Math.min(n + 1, i + 1);
        }
        long[] order = new long[n];
        for (int i = 0; i < n; i++) order[i] = (long) d[i] * 100000 + i + 1;
        Arrays.sort(order);
        long best = 0;
        for (int k = n - 1; k >= 0; k--) {
            int i = (int) (order[k] % 100000);
            int left = before[i], right = after[i];
            long wide = Math.max(right - before[left], after[right] - left) - 1;
            if (wide >= 2 && wide * d[i - 1] > best) {  // viz: berth
                best = wide * d[i - 1];
            }
            after[left] = right;
            before[right] = left;
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] d = new int[n];
        for (int i = 0; i < n; i++) d[i] = in.nextInt();
        System.out.println(biggestStage(d));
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
