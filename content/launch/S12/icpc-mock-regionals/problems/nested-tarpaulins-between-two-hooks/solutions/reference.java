import java.io.*;
import java.util.*;

public class Main {
    // Peg i is at (x[i], y[i]). Return the length of the longest nest.
    static int longestNest(long L, long[] x, long[] y) {
        int n = x.length;
        Integer[] order = new Integer[n];
        for (int i = 0; i < n; i++) order[i] = i;
        Arrays.sort(order, (i, j) -> {
            int c = Long.compare(x[i] * y[j], x[j] * y[i]);
            if (c != 0) return c;
            return Long.compare((L - x[j]) * y[i], (L - x[i]) * y[j]);
        });
        int[] tails = new int[n];
        int size = 0;
        for (int i : order) {
            int low = 0, high = size;
            while (low < high) {
                int mid = (low + high) / 2, j = tails[mid];
                if ((L - x[j]) * y[i] < (L - x[i]) * y[j]) low = mid + 1;
                else high = mid;
            }
            tails[low] = i;  // viz: place
            if (low == size) size++;
        }
        return size;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long L = in.nextLong();
        long[] x = new long[n], y = new long[n];
        for (int i = 0; i < n; i++) {
            x[i] = in.nextLong();
            y[i] = in.nextLong();
        }
        System.out.println(longestNest(L, x, y));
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
