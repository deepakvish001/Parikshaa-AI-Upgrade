import java.io.*;
import java.util.*;

public class Main {
    static class DishBoard {
        private final int[] have = new int[100001], older = new int[100001], newer = new int[100001];
        private final int[] tail = new int[60002], up = new int[60002], down = new int[60002];

        private void join(int dish, int c, int after) {
            if (tail[c] == 0) {
                int higher = up[after];
                up[after] = c;
                down[c] = after;
                up[c] = higher;
                down[higher] = c;
            }
            int last = tail[c];
            older[dish] = last;
            newer[dish] = 0;
            if (last != 0) newer[last] = dish;
            tail[c] = dish;
            have[dish] = c;
        }

        private void leave(int dish) {
            int c = have[dish], old = older[dish], nw = newer[dish];
            if (old != 0) newer[old] = nw;
            if (nw != 0) older[nw] = old;
            else tail[c] = old;
            if (tail[c] == 0) {
                up[down[c]] = up[c];
                down[up[c]] = down[c];
            }
            have[dish] = 0;
        }

        int order(int dish) {
            int c = have[dish];
            if (c != 0) leave(dish);
            join(dish, c + 1, c == 0 || tail[c] != 0 ? c : down[c]);
            return c + 1;  // viz: order
        }

        int cancel(int dish) {
            int c = have[dish];
            if (c == 0) return 0;
            leave(dish);
            if (c > 1) join(dish, c - 1, down[c]);
            return c - 1;  // viz: cancel
        }

        int drop(int dish) {
            int c = have[dish];
            if (c != 0) leave(dish);
            return c;  // viz: drop
        }

        int hottest() {
            int found = tail[down[0]];
            return found;  // viz: hot
        }

        int coldest() {
            int found = tail[up[0]];
            return found;  // viz: cold
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        DishBoard board = new DishBoard();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String op = in.next();
            int result;
            if (op.equals("H")) result = board.hottest();
            else if (op.equals("L")) result = board.coldest();
            else if (op.equals("O")) result = board.order(in.nextInt());
            else if (op.equals("C")) result = board.cancel(in.nextInt());
            else result = board.drop(in.nextInt());
            out.append(result).append('\n');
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
