import java.io.*;
import java.util.*;

public class Main {
    // Seats 0..placed-1 are filled, friend `last` sits in seat placed-1 (-1: no one yet),
    // used[i] tells who is seated. Returns how many ways there are to fill the other seats
    // so that every two neighbours differ in height by at most d.
    static long countSeatings(int[] h, int d, boolean[] used, int last, int placed) {
        int n = h.length;
        if (placed == n) {
            return 1;  // viz: full
        }
        long total = 0;
        for (int i = 0; i < n; i++) {
            if (used[i]) continue;
            if (last != -1 && Math.abs(h[i] - h[last]) > d) {
                continue;  // viz: cut
            }
            used[i] = true;
            total += countSeatings(h, d, used, i, placed + 1);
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
        System.out.println(countSeatings(h, d, new boolean[n], -1, 0));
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
