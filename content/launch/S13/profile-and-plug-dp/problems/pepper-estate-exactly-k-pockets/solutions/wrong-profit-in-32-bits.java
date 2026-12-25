import java.io.*;
import java.util.*;

public class Main {
    static final long IMPOSSIBLE = -1000000000000000000L;

    static int parts;

    // Number the groups 1, 2, ... in the order of the border; parts is how many there are.
    static int packed(int[] groups, int c) {
        int[] name = new int[10];
        int key = 0;
        parts = 0;
        for (int t = 0; t < c; t++) {
            if (groups[t] > 0 && name[groups[t]] == 0) name[groups[t]] = ++parts;
            key |= name[groups[t]] << (3 * t);
        }
        return key;
    }

    static long[] rowOf(HashMap<Integer, long[]> table, int key, int k) {
        long[] row = table.get(key);
        if (row == null) {
            row = new long[k + 1];
            Arrays.fill(row, IMPOSSIBLE);
            table.put(key, row);
        }
        return row;
    }

    // Return the largest profit with exactly k pockets, or IMPOSSIBLE.
    static long bestPurchase(int r, int c, int k, int[][] profit) {
        // a state is 3 bits a plot and one bit for the diagonal plot
        HashMap<Integer, long[]> layer = new HashMap<>();
        rowOf(layer, 0, k)[0] = 0;
        long best = IMPOSSIBLE;
        for (int i = 0; i < r; i++) {
            for (int j = 0; j < c; j++) {
                long gain = profit[i][j];
                HashMap<Integer, long[]> following = new HashMap<>();
                for (Map.Entry<Integer, long[]> e : layer.entrySet()) {
                    int state = e.getKey(), same = 0;
                    long[] row = e.getValue();
                    boolean diagonal = (state >> 21 & 1) == 1;
                    int[] groups = new int[c];
                    for (int t = 0; t < c; t++) groups[t] = state >> (3 * t) & 7;
                    int up = groups[j], left = j > 0 ? groups[j - 1] : 0;
                    int before = up > 0 && j < c - 1 ? 1 << 21 : 0;  // the plot above is the next plot's diagonal
                    for (int g : groups) if (g == up) same++;
                    if (up == 0 || same > 1) {
                        groups[j] = 0;
                        long[] to = rowOf(following, packed(groups, c) | before, k);
                        for (int p = 0; p <= k; p++) to[p] = Math.max(to[p], row[p]);
                    }
                    for (int t = 0; t < c; t++)
                        if (groups[t] > 0 && (groups[t] == up || groups[t] == left)) groups[t] = 9;
                    groups[j] = 9;
                    int pocket = up > 0 && up == left && !diagonal ? 1 : 0;
                    long[] to = rowOf(following, packed(groups, c) | before, k);
                    for (int p = 0; p + pocket <= k; p++)
                        if (row[p] != IMPOSSIBLE) to[p + pocket] = Math.max(to[p + pocket], (int) (row[p] + gain));
                    if (parts == 1) best = Math.max(best, to[k]);
                }
                layer = following;  // viz: plot
            }
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int r = in.nextInt(), c = in.nextInt(), k = in.nextInt();
        int[][] profit = new int[r][c];
        for (int[] row : profit)
            for (int j = 0; j < c; j++) row[j] = in.nextInt();
        long best = bestPurchase(r, c, k, profit);
        System.out.println(best == IMPOSSIBLE ? "IMPOSSIBLE" : Long.toString(best));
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
