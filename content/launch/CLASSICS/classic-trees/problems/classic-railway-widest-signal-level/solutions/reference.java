import java.io.*;
import java.util.*;

public class Main {
    // Junctions 1..n, junction 1 is on top, 0 means no junction. Return the largest width.
    static long widestRow(int n, int[] left, int[] right) {
        int[] queue = new int[n + 1];
        long[] slot = new long[n + 1];
        queue[0] = 1;
        int head = 0, tail = 1;
        long best = 0;
        while (head < tail) {
            int end = tail;
            long first = slot[queue[head]];
            long width = slot[queue[end - 1]] - first + 1;
            best = Math.max(best, width);  // viz: row
            while (head < end) {
                int x = queue[head++];
                long p = slot[x] - first;
                if (left[x] != 0) {
                    slot[left[x]] = 2 * p;
                    queue[tail++] = left[x];
                }
                if (right[x] != 0) {
                    slot[right[x]] = 2 * p + 1;
                    queue[tail++] = right[x];
                }
            }
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] left = new int[n + 1], right = new int[n + 1];
        for (int i = 1; i <= n; i++) { left[i] = in.nextInt(); right[i] = in.nextInt(); }
        System.out.println(widestRow(n, left, right));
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
