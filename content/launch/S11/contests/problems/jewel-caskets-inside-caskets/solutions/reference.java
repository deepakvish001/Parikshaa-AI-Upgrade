import java.io.*;
import java.util.*;

public class Main {
    static int[][] side, inside;
    static int[] used;
    static boolean[] seen;
    static int c;

    static boolean fits(int i, int j) {
        return side[i][0] < side[j][0] && side[i][1] < side[j][1] && side[i][2] < side[j][2];
    }

    static boolean place(int i) {
        for (int j = 0; j < side.length; j++) {
            if (seen[j] || !fits(i, j)) continue;
            seen[j] = true;
            if (used[j] < c) {
                inside[j][used[j]++] = i;
                return true;
            }
            for (int k = 0; k < c; k++) {
                if (place(inside[j][k])) {
                    inside[j][k] = i;
                    return true;
                }
            }
        }
        return false;
    }

    // box[i] holds the three sides of casket i. Return how many caskets stay on the shelf.
    static int casketsOnShelf(int n, int trays, int[][] box) {
        c = trays;
        side = box;
        for (int[] b : side) java.util.Arrays.sort(b);
        inside = new int[n][c];
        used = new int[n];
        int shelf = n;  // viz: start
        for (int i = 0; i < n; i++) {
            seen = new boolean[n];
            if (place(i)) shelf--;  // viz: put
        }
        return shelf;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int c = in.nextInt();
        int[][] box = new int[n][3];
        for (int i = 0; i < n; i++)
            for (int k = 0; k < 3; k++) box[i][k] = in.nextInt();
        System.out.println(casketsOnShelf(n, c, box));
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
