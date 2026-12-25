import java.io.*;
import java.util.*;

public class Main {
    // roll[i], left[i] and right[i] belong to student i; 0 means no junior. Return the fewest swaps.
    static int fewestSwaps(int n, int[] roll, int[] left, int[] right) {
        int swaps = 0;
        int[] queue = new int[n];
        queue[0] = 1;
        int from = 0, to = 1;
        while (from < to) {
            int k = to - from;
            long[] keys = new long[k];
            for (int i = 0; i < k; i++) keys[i] = (long) roll[queue[from + i]] * 100000 + i;
            Arrays.sort(keys);
            boolean[] seen = new boolean[k];
            for (int start = 0; start < k; start++) {
                if (seen[start]) continue;
                int at = start, length = 0;
                while (!seen[at]) {
                    seen[at] = true;
                    at = (int) (keys[at] % 100000);
                    length++;
                }
                swaps += length - 1;  // viz: cycle
            }
            int end = to;
            for (; from < end; from++) {
                int v = queue[from];
                if (left[v] != 0) queue[to++] = left[v];
                if (right[v] != 0) queue[to++] = right[v];
            }
        }
        return swaps;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] roll = new int[n + 1];
        int[] left = new int[n + 1];
        int[] right = new int[n + 1];
        for (int i = 1; i <= n; i++) roll[i] = in.nextInt();
        for (int i = 1; i <= n; i++) {
            left[i] = in.nextInt();
            right[i] = in.nextInt();
        }
        System.out.println(fewestSwaps(n, roll, left, right));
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
