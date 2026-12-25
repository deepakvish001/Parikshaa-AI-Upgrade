import java.io.*;
import java.util.*;

public class Main {
    static class RiderBoard {
        private final TreeSet<int[]> order = new TreeSet<>(
            (a, b) -> a[0] != b[0] ? Integer.compare(b[0], a[0]) : Integer.compare(a[1], b[1]));
        private final HashMap<Integer, int[]> at = new HashMap<>();  // rider -> {total, change number, rider}
        private int turn = 0;

        private int leader() {
            return order.isEmpty() ? 0 : order.first()[2];
        }

        int add(int rider, int points) {
            int total = 0;
            int[] old = at.get(rider);
            if (old != null) {
                total = old[0];
                order.remove(old);
            }
            int[] now = {total + points, ++turn, rider};
            at.put(rider, now);
            order.add(now);
            return leader();  // viz: add
        }

        int leave(int rider) {
            int[] old = at.remove(rider);
            if (old != null) order.remove(old);
            return leader();  // viz: gone
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        RiderBoard board = new RiderBoard();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String op = in.next();
            int rider = in.nextInt();
            out.append(op.equals("A") ? board.add(rider, in.nextInt()) : board.leave(rider)).append('\n');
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
