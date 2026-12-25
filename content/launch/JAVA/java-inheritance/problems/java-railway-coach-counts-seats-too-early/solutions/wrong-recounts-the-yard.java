import java.io.*;
import java.util.*;

public class Main {
    static class Coach {
        protected final int rows;
        final int first;

        Coach(int rows) {
            this.rows = rows;
            this.first = capacity();
        }

        int capacity() {
            return rows * 4;
        }

        void change(int x) {
        }
    }

    static class SleeperCoach extends Coach {
        private int side = 6;
        private int berths;

        SleeperCoach(int rows, int berths) {
            super(rows);
            this.berths = berths;
        }

        @Override
        int capacity() {
            return rows * side + berths;
        }

        @Override
        void change(int x) {
            berths = x;
        }
    }

    static class ChairCoach extends Coach {
        private int removed;

        ChairCoach(int rows, int removed) {
            super(rows);
            this.removed = removed;
        }

        @Override
        int capacity() {
            return rows * 5 - removed;
        }

        @Override
        void change(int x) {
            removed = x;
        }
    }

    static class Yard {
        private final java.util.LinkedList<Coach> coaches = new java.util.LinkedList<>();
        private long sum;

        void add(Coach c) {
            coaches.add(c);
            sum += c.capacity() - c.first;
        }

        Coach get(int i) {
            return coaches.get(i - 1);
        }

        void change(int i, int x) {
            Coach c = get(i);
            int before = c.capacity();
            c.change(x);
            sum += c.capacity() - before;
        }

        long gained() {
            long s = 0;
            for (int i = 0; i < coaches.size(); i++) {
                Coach c = coaches.get(i);
                s += c.capacity() - c.first;
            }
            return s + (sum - s);
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int q = in.nextInt();
        Yard yard = new Yard();
        for (int i = 0; i < n; i++) {
            String kind = in.next();
            int rows = in.nextInt();
            if (kind.equals("C")) yard.add(new Coach(rows));
            else if (kind.equals("S")) yard.add(new SleeperCoach(rows, in.nextInt()));
            else yard.add(new ChairCoach(rows, in.nextInt()));
        }
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String op = in.next();
            if (op.equals("g")) {
                out.append(yard.gained()).append('\n');
                continue;
            }
            int i = in.nextInt();
            if (op.equals("u")) {
                yard.change(i, in.nextInt());
            } else {
                Coach c = yard.get(i);
                out.append(c.first).append(' ').append(c.capacity()).append('\n');
            }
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
