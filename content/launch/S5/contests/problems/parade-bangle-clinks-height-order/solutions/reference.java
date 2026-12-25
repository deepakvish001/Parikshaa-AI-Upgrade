import java.io.*;
import java.util.*;

public class Main {
    // Return the smallest total number of clinks.
    static long totalClinks(int[] h, int[] b) {
        int n = h.length;
        int[][] line = new int[n][];
        int[][] merged = new int[n][];
        for (int i = 0; i < n; i++) line[i] = new int[] {h[i], b[i]};
        long total = 0;
        for (int width = 1; width < n; width *= 2) {
            for (int low = 0; low < n; low += 2 * width) {
                int mid = Math.min(low + width, n), high = Math.min(low + 2 * width, n);
                long waiting = 0;
                for (int i = low; i < mid; i++) waiting += line[i][1];
                int i = low, at = low;
                for (int j = mid; j < high; j++) {
                    while (i < mid && line[i][0] <= line[j][0]) {
                        waiting -= line[i][1];
                        merged[at++] = line[i++];  // viz: stay
                    }
                    total += line[j][1] * waiting;
                    merged[at++] = line[j];  // viz: pass
                }
                while (i < mid) merged[at++] = line[i++];
            }
            line = merged.clone();
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] h = new int[n];
        int[] b = new int[n];
        for (int i = 0; i < n; i++) h[i] = in.nextInt();
        for (int i = 0; i < n; i++) b[i] = in.nextInt();
        System.out.println(totalClinks(h, b));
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
