import java.io.*;
import java.util.*;

public class Main {
    static int[][] pairs;
    static int made;

    static void add(int a, int b) {
        pairs[made++] = new int[] {a, b};
    }

    // pairs around one centre: (left, right), (left + 1, right - 1), ...
    static void nest(int left, int right, int howMany) {
        for (int i = 0; i < howMany; i++) add(left + i, right - i);
    }

    static final int[][][] SMALL = {
        {}, {{1, 2}}, {{1, 3}, {4, 5}}, {{1, 4}, {3, 5}, {6, 7}}, {{1, 5}, {2, 4}, {3, 6}, {7, 8}},
        {{1, 6}, {2, 4}, {3, 7}, {5, 8}, {9, 10}}};

    static int[][] allPairs(int n) {
        if (n <= 5) return SMALL[n];
        pairs = new int[n][];
        made = 0;
        int s = (n + 1) / 4;
        if (n % 4 == 0) {
            nest(4 * s, 8 * s, 2 * s);
            nest(1, 4 * s - 2, s - 2);
            nest(s + 2, 3 * s - 1, s - 2);
            add(s - 1, 3 * s);
            add(s, s + 1);
            add(2 * s, 4 * s - 1);
            add(2 * s + 1, 6 * s);
        } else if (n % 4 == 1) {
            nest(4 * s + 2, 8 * s + 2, 2 * s);
            nest(1, 4 * s, s);
            pairs = new int[n + 1][];
            made = 0;
            nest(4 * s + 2, 8 * s + 2, 2 * s);
            nest(1, 4 * s, s);
            add(s + 1, s + 2);
            add(2 * s + 1, 6 * s + 2);
            nest(s + 3, 3 * s, s - 1);
            pairs[n] = pairs[0];
            add(2 * s + 2, 4 * s + 1);
        } else if (n % 4 == 2) {
            nest(1, 4 * s + 1, 2 * s);
            nest(4 * s + 4, 8 * s + 3, s - 1);
            nest(5 * s + 3, 7 * s + 2, s - 1);
            add(2 * s + 1, 6 * s + 2);
            add(4 * s + 2, 6 * s + 3);
            add(4 * s + 3, 8 * s + 5);
            add(7 * s + 3, 7 * s + 4);
        } else {
            nest(4 * s + 1, 8 * s - 3, 2 * s - 2);
            nest(1, 4 * s - 2, s - 2);
            nest(s + 2, 3 * s - 1, s - 2);
            add(s - 1, 3 * s);
            add(s, s + 1);
            add(2 * s, 4 * s - 1);
            add(2 * s + 1, 6 * s - 1);
            add(4 * s, 8 * s - 1);
        }
        return pairs;
    }

    // g[i] is the distance of pair i, for i = 1..n (g[0] is not used). Return the shelf.
    static int[] twinShelf(int n, int[] g) {
        int[] pairOf = new int[n + 1];
        for (int i = 1; i <= n; i++) pairOf[g[i]] = i;
        int length = n % 4 < 2 ? 2 * n : 2 * n + 1;
        int[] shelf = new int[length];
        for (int[] p : allPairs(n)) {
            shelf[p[0] - 1] = shelf[p[1] - 1] = pairOf[p[1] - p[0]];  // viz: place
        }
        return shelf;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] g = new int[n + 1];
        for (int i = 1; i <= n; i++) g[i] = in.nextInt();
        int[] shelf = twinShelf(n, g);
        StringBuilder out = new StringBuilder();
        out.append(shelf.length).append('\n');
        for (int v : shelf) out.append(v).append(' ');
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
