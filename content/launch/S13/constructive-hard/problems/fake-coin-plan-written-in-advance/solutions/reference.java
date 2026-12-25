import java.io.*;
import java.util.*;

public class Main {
    // one row of w numbers (1 left, -1 right, 0 aside) for each coin
    static List<int[]> makeRows(int n, int g, int w) {
        List<int[]> rows = new ArrayList<>();
        int groups = n / 3, first = 0, second = 0;
        if (n % 3 == 2 && g == 0) {
            int[][] special = {{1, 1, -1}, {0, 0, -1}, {0, -1, 1}, {-1, 0, 1}};
            for (int[] r : special) {
                int[] row = Arrays.copyOf(r, w);
                for (int c = 3; c < w; c++) row[c] = r[2];
                rows.add(row);
            }
            groups--;
            int power = 1;
            for (int i = 0; i < w - 2; i++) power *= 3;
            first = (power - 1) / 2;
            second = power + 2 * first;
        }
        for (int code = 1; groups > 0; code++) {
            int[] row = new int[w];
            int lead = 0;
            for (int c = w - 1, x = code; c >= 1; c--, x /= 3) {
                row[c] = x % 3 == 2 ? -1 : x % 3;
                if (row[c] != 0) lead = row[c];
            }
            if (lead == -1 || code == first || code == second) continue;
            for (int turn = 0; turn < 3; turn++) {
                rows.add(row);
                row = row.clone();
                for (int c = 0; c < w; c++) row[c] = row[c] == 1 ? -1 : row[c] + 1;
            }
            groups--;
        }
        if (n % 3 != 0) rows.add(new int[w]);
        if (n % 3 == 2 && g == 1) {
            int[] ones = new int[w];
            Arrays.fill(ones, 1);
            rows.add(ones);
        }
        return rows;
    }

    // Return null if no plan works. Else one row for each weighing: side[c][i] is 1 if coin i
    // is on the left pan, -1 on the right, 0 aside (i = 0 is coin 0).
    static int[][] planWeighings(int n, int g) {
        if (n == 2 && g == 0) return null;
        int w = 0;
        for (int power = 1; (power + 2 * g - 1) / 2 < n && n > 1; power *= 3) w++;
        int[][] side = new int[w][n + 1];
        List<int[]> rows = makeRows(n, g, w);
        for (int coin = 1; coin <= n; coin++) {
            int[] row = rows.get(coin - 1);  // viz: coin
            for (int c = 0; c < w; c++) {
                side[c][coin] = row[c];
                side[c][0] -= row[c];
            }
        }
        return side;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), g = in.nextInt();
        int[][] side = planWeighings(n, g);
        if (side == null) {
            System.out.println(-1);
            return;
        }
        StringBuilder out = new StringBuilder();
        out.append(side.length).append('\n');
        for (int[] s : side) {
            StringBuilder left = new StringBuilder(), right = new StringBuilder();
            int used = 0;
            for (int i = 0; i <= n; i++) {
                if (s[i] == 1) used++;
                if (s[i] != 0) (s[i] == 1 ? left : right).append(i).append(' ');
            }
            out.append(used).append('\n').append(left).append('\n').append(right).append('\n');
        }
        System.out.print(out);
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
