import java.io.*;
import java.util.*;

public class Main {
    static int movePlates(int n, char src, char dst, char via, StringBuilder moves) {
        // Base case: a single plate goes straight from src to dst.
        if (n == 1) {
            moves.append("plate 1: ").append(src).append(" -> ").append(dst).append('\n');  // viz: base
            return 1;
        }
        // Leap of faith: movePlates(n - 1, ...) moves the n - 1 smaller plates correctly.
        // 1. Park the n - 1 smaller plates on the helper shelf.
        int first = movePlates(n - 1, src, via, dst, moves);
        // 2. Plate n is now alone on src, and dst is empty: move it.
        moves.append("plate ").append(n).append(": ").append(src).append(" -> ").append(dst).append('\n');  // viz: big
        // 3. Bring the n - 1 plates from the helper onto plate n.
        int second = movePlates(n - 1, via, dst, src, moves);
        int total = first + 1 + second;  // viz: done
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            char src = in.next().charAt(0);
            char dst = in.next().charAt(0);
            char via = (char) ('A' + 'B' + 'C' - src - dst);
            StringBuilder moves = new StringBuilder();
            int count = movePlates(n, src, dst, via, moves);
            out.append(count).append('\n').append(moves);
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
