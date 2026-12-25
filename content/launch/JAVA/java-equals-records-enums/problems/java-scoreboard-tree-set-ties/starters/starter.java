import java.io.*;
import java.util.*;

public class Main {
    // Write the record Score (it implements Comparable<Score>) and the class Board.
    record Score(String name, int runs, int balls) implements Comparable<Score> {
        public int compareTo(Score o) { return 0; }
    }
    static class Board {
        void put(Score s) {}
        boolean remove(String name) { return false; }
        int size() { return 0; }
        String leader() { return "-"; }
        String below(String name) { return "-"; }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        Board board = new Board();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            int type = in.nextInt();
            if (type == 1) {
                board.put(new Score(in.next(), in.nextInt(), in.nextInt()));
                out.append(board.size()).append(' ').append(board.leader());
            } else if (type == 2) {
                out.append(board.remove(in.next())).append(' ');
                out.append(board.size()).append(' ').append(board.leader());
            } else if (type == 3) {
                out.append(board.below(in.next()));
            } else {
                Score a = new Score(in.next(), in.nextInt(), in.nextInt());
                Score b = new Score(in.next(), in.nextInt(), in.nextInt());
                out.append(a.equals(b)).append(' ').append(Integer.signum(a.compareTo(b)));
            }
            out.append('\n');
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
