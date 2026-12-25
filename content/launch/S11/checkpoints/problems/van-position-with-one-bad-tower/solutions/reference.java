import java.io.*;
import java.util.*;

public class Main {
    static long[] first = new long[4], second = new long[4];
    static int[] who = new int[4];

    static void add(int s, long value, int i) {
        if (value > first[s]) { second[s] = first[s]; first[s] = value; who[s] = i; }
        else if (value > second[s]) second[s] = value;
    }

    static long bound(int s, int skip) {
        return skip == who[s] ? second[s] : first[s];
    }

    static long crossings(int skip) {
        long a = bound(0, skip), b = -bound(1, skip), c = bound(2, skip), d = -bound(3, skip);
        if (a > b || c > d) return 0;
        long eu = (b >> 1) - ((a - 1) >> 1);
        long ev = (d >> 1) - ((c - 1) >> 1);
        return eu * ev + (b - a + 1 - eu) * (d - c + 1 - ev);
    }

    // towers[i] = {x, y, r}. Return the number of possible crossings.
    static long countSpots(int[][] towers) {
        int n = towers.length;
        for (int s = 0; s < 4; s++) { first[s] = second[s] = -(1L << 60); who[s] = -1; }
        for (int i = 0; i < n; i++) {
            long x = towers[i][0], y = towers[i][1], r = towers[i][2];
            add(0, x + y - r, i); add(1, -x - y - r, i);  // viz: turn
            add(2, x - y - r, i); add(3, y - x - r, i);
        }
        long everyone = crossings(-1), total = everyone;
        for (int i = 0; i < n; i++) {
            total += crossings(i) - everyone;  // viz: skip
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[][] towers = new int[n][3];
        for (int i = 0; i < n; i++)
            for (int j = 0; j < 3; j++) towers[i][j] = in.nextInt();
        System.out.println(countSpots(towers));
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
