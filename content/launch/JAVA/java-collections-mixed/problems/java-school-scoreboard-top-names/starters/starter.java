import java.io.*;
import java.util.*;

public class Main {
// Write the class Board here.
static class Board {
    void add(String name, int points) {}
    void drop(String name) {}
    Integer score(String name) { return null; }
    List<String> top(int k) { return new ArrayList<>(); }
}

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        Board board = new Board();
        List<String> last = new ArrayList<>();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String op = in.next();
            if (op.equals("add")) {
                String name = in.next();
                board.add(name, in.nextInt());
            } else if (op.equals("drop")) board.drop(in.next());
            else if (op.equals("score")) {
                Integer s = board.score(in.next());
                out.append(s == null ? "-" : s.toString()).append('\n');
            } else {
                if (op.equals("top")) last = board.top(in.nextInt());
                out.append(last.isEmpty() ? "-" : String.join(" ", last)).append('\n');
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
