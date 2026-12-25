import java.io.*;
import java.util.*;

// Write the class Board here.
class Board {
    void add(String name, int runs, int balls) {}
    String take() { return null; }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        Board board = new Board();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            if (in.next().equals("add")) {
                String name = in.next();
                int runs = in.nextInt();
                board.add(name, runs, in.nextInt());
            } else {
                String got = board.take();
                out.append(got == null ? "none" : got).append('\n');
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
