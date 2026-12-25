import java.io.*;
import java.util.*;

public class Main {
    // Return one valid row as kind numbers 1..m, or an empty array when none exists.
    static int[] buildRow(int[] c, int[] lim) {
        int m = c.length;
        int[] left = c.clone();
        long total = 0;
        for (int x : c) total += x;
        for (int i = 0; i < m; i++)
            if (left[i] > lim[i] * (total - left[i] + 1)) return new int[0];
        int[] row = new int[(int) total];
        int at = 0, last = -1, run = 0;
        while (total > 0) {
            for (int x = 0; x < m; x++) {
                if (left[x] == 0 || (x == last && run == lim[x])) continue;
                int now = x == last ? run + 1 : 1;
                left[x]--;
                total--;
                boolean safe = true;
                for (int i = 0; i < m; i++) {
                    long room = lim[i] * (total - left[i] + 1) - (i == x ? now : 0);
                    if (left[i] > room) safe = false;
                }
                if (safe) {
                    row[at++] = x + 1;  // viz: place
                    last = x;
                    run = now;
                    break;
                }
                left[x]++;
                total++;
            }
        }
        return row;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt();
        int[] c = new int[m];
        int[] lim = new int[m];
        for (int i = 0; i < m; i++) c[i] = in.nextInt();
        for (int i = 0; i < m; i++) lim[i] = in.nextInt();
        int[] row = buildRow(c, lim);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < row.length; i++) out.append(i > 0 ? " " : "").append(row[i]);
        System.out.println(row.length == 0 ? "-1" : out.toString());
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
