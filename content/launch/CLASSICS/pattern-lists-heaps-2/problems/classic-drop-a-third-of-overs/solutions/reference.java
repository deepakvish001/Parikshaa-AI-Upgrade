import java.io.*;
import java.util.*;

public class Main {
    // runs has 3n numbers. Return the smallest early sum minus late sum.
    static long minDifference(int n, int[] runs) {
        long[] left = new long[3 * n];
        PriorityQueue<Integer> low = new PriorityQueue<>(Collections.reverseOrder());
        long total = 0;
        for (int i = 0; i < n; i++) {
            low.add(runs[i]);
            total += runs[i];
        }
        left[n - 1] = total;
        for (int i = n; i < 2 * n; i++) {
            low.add(runs[i]);
            total += runs[i] - low.poll();  // viz: left
            left[i] = total;
        }
        PriorityQueue<Integer> high = new PriorityQueue<>();
        long late = 0;
        for (int i = 2 * n; i < 3 * n; i++) {
            high.add(runs[i]);
            late += runs[i];
        }
        long best = left[2 * n - 1] - late;
        for (int i = 2 * n - 1; i >= n; i--) {
            high.add(runs[i]);
            late += runs[i] - high.poll();  // viz: right
            best = Math.min(best, left[i - 1] - late);  // viz: wall
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] runs = new int[3 * n];
        for (int i = 0; i < 3 * n; i++) runs[i] = in.nextInt();
        System.out.println(minDifference(n, runs));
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
