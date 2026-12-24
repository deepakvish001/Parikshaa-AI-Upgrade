import java.io.*;
import java.util.*;

public class Main {
    // Return the ropes tied when platform 1, 2, ..., n is first reached.
    static int[] ropesSeen(int n, int[] left, int[] right) {
        int[] way = right.clone();
        int[] seen = new int[n];
        int at = 1, ropes = 0;
        while (at != 0) {
            if (left[at] == 0) {
                seen[at - 1] = ropes;  // viz: leaf
                at = way[at];
                continue;
            }
            int q = left[at];
            while (way[q] != 0 && way[q] != at) q = way[q];
            if (way[q] == 0) {
                seen[at - 1] = ropes;
                way[q] = at;
                ropes++;  // viz: tie
                at = left[at];
            } else {
                way[q] = 0;
                ropes--;
                at = way[at];
            }
        }
        return seen;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] left = new int[n + 1];
        int[] right = new int[n + 1];
        for (int p = 1; p <= n; p++) {
            left[p] = in.nextInt();
            right[p] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int x : ropesSeen(n, left, right)) out.append(x).append(' ');
        System.out.println(out.toString().trim());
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
