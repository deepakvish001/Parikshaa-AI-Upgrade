import java.io.*;
import java.util.*;

public class Main {
    // Write Coach, SleeperCoach, ChairCoach and Yard here.
    static class Coach {
        int first;
        Coach(int rows) {}
        int capacity() { return 0; }
        void change(int x) {}
    }
    static class SleeperCoach extends Coach {
        SleeperCoach(int rows, int berths) { super(rows); }
    }
    static class ChairCoach extends Coach {
        ChairCoach(int rows, int removed) { super(rows); }
    }
    static class Yard {
        void add(Coach c) {}
        Coach get(int i) { return new Coach(1); }
        void change(int i, int x) {}
        long gained() { return 0; }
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
