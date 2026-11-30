import java.io.*;
import java.util.*;

public class Main {
    // Wrong: treats the row as a round table. When the row is full it also checks the
    // last friend against the first, so rows whose two ends differ by more than d are lost.
    static long countSeatings(int[] h, int d, boolean[] used, int first, int last, int placed) {
        int n = h.length;
        if (placed == n) return (n == 1 || Math.abs(h[first] - h[last]) <= d) ? 1 : 0;
        long total = 0;
        for (int i = 0; i < n; i++) {
            if (used[i]) continue;
            if (last != -1 && Math.abs(h[i] - h[last]) > d) continue;
            used[i] = true;
            total += countSeatings(h, d, used, first == -1 ? i : first, i, placed + 1);
            used[i] = false;
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int d = in.nextInt();
        int[] h = new int[n];
        for (int i = 0; i < n; i++) h[i] = in.nextInt();
        System.out.println(countSeatings(h, d, new boolean[n], -1, -1, 0));
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
