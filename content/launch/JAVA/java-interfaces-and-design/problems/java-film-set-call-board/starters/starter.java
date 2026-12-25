import java.io.*;
import java.util.*;
import java.util.function.IntConsumer;

// Write the class Board (and any helper types you want).
class Board {
    int join(String kind, int k) { return 0; }
    boolean leave(int id) { return false; }
    void call(IntConsumer heard) {}
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        Board board = new Board();
        StringBuilder out = new StringBuilder();
        long[] tally = new long[2];
        while (q-- > 0) {
            String cmd = in.next();
            if (cmd.equals("in")) {
                String kind = in.next();
                int k = kind.equals("temp") || kind.equals("relay") ? in.nextInt() : 0;
                out.append(board.join(kind, k)).append('\n');
            } else if (cmd.equals("out")) {
                out.append(board.leave(in.nextInt()) ? "gone\n" : "no\n");
            } else {
                tally[0] = 0;
                tally[1] = 0;
                board.call(id -> {
                    tally[0]++;
                    tally[1] = (tally[1] * 31 + id) % 1000000007L;
                });
                out.append(tally[0]).append(' ').append(tally[1]).append('\n');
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
