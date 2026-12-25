import java.io.*;
import java.util.*;

public class Main {
    // Write the class Board here.
    static class Board {
        void add(String name, int points) {}
        void remove(String name) {}
        String top() { return "none"; }
        String above(String name) { return "none"; }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        Board board = new Board();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String op = in.next();
            if (op.equals("add")) {
                String name = in.next();
                board.add(name, in.nextInt());
            } else if (op.equals("remove")) {
                board.remove(in.next());
            } else if (op.equals("top")) {
                out.append(board.top()).append('\n');
            } else {
                out.append(board.above(in.next())).append('\n');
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
