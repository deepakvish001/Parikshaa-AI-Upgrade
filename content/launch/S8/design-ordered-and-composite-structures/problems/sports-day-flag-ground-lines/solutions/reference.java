import java.io.*;
import java.util.*;

public class Main {
    static class FlagGround {
        private final int n;
        private final byte[] flags;
        private final int[][] cnt;
        private final int[] full = new int[3];

        FlagGround(int n) {
            this.n = n;
            flags = new byte[n * n];
            cnt = new int[3][2 * n + 2];
        }

        private void change(int row, int col, int team, int delta) {
            int[] lines = {row - 1, n + col - 1, row == col ? 2 * n : -1, row + col == n + 1 ? 2 * n + 1 : -1};
            for (int line : lines) {
                if (line < 0) continue;
                int old = cnt[team][line];
                full[team] += (old + delta == n ? 1 : 0) - (old == n ? 1 : 0);
                cnt[team][line] = old + delta;
            }
        }

        int place(int row, int col, int team) {
            int at = (row - 1) * n + col - 1;
            int old = flags[at];
            if (old != team) {
                if (old != 0) change(row, col, old, -1);
                flags[at] = (byte) team;
                change(row, col, team, 1);
            }
            return full[team];  // viz: place
        }

        int lift(int row, int col) {
            int at = (row - 1) * n + col - 1;
            int old = flags[at], broken = 0;
            if (old != 0) {
                int before = full[old];
                flags[at] = 0;
                change(row, col, old, -1);
                broken = before - full[old];
            }
            return broken;  // viz: lift
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        FlagGround ground = new FlagGround(n);
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String op = in.next();
            int row = in.nextInt(), col = in.nextInt();
            out.append(op.equals("P") ? ground.place(row, col, in.nextInt()) : ground.lift(row, col)).append('\n');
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
