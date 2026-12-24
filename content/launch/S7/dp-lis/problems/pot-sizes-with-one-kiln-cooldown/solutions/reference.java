import java.io.*;
import java.util.*;

public class Main {
    // Places x in the sorted ends and returns the new size.
    static int place(int[] ends, int size, int x) {
        int lo = 0, hi = size;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (ends[mid] < x) lo = mid + 1;
            else hi = mid;
        }
        ends[lo] = x;
        return lo == size ? size + 1 : size;
    }

    // The largest number of pots with at most one cool-down.
    static int mostPots(int n, int[] s) {
        int[] after = new int[n + 1];
        int[] ends = new int[n];
        int size = 0;
        for (int i = n - 1; i >= 0; i--) {
            size = place(ends, size, -s[i]);
            after[i] = size;
        }
        size = 0;
        int best = after[0];
        for (int i = 0; i < n; i++) {
            size = place(ends, size, s[i]);
            best = Math.max(best, size + after[i + 1]);  // viz: cut
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] s = new int[n];
        for (int i = 0; i < n; i++) s[i] = in.nextInt();
        System.out.println(mostPots(n, s));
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
