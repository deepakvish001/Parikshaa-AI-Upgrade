import java.io.*;
import java.util.*;

public class Main {
    // places[i] is {x, y}. Return the three counts.
    static int[] sortPlaces(long d, long[][] places) {
        int[] groups = new int[3];
        for (long[] p : places) {
            long walk = Math.abs(p[0]) + Math.abs(p[1]);
            long square = p[0] * p[0] + p[1] * p[1];
            int group = walk <= d ? 0 : square <= d * d ? 1 : 2;
            groups[group]++;  // viz: place
        }
        return groups;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long d = in.nextLong();
        long[][] places = new long[n][2];
        for (int i = 0; i < n; i++) {
            places[i][0] = in.nextLong();
            places[i][1] = in.nextLong();
        }
        int[] g = sortPlaces(d, places);
        System.out.println(g[0] + " " + g[1] + " " + g[2]);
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
