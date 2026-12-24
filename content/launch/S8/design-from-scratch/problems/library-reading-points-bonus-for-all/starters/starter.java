import java.io.*;
import java.util.*;

public class Main {
    static class PointsBook {

        void join(int id, int points) {
        }

        void bonus(int d) {
        }

        long get(int id) {
            return -1;
        }

        long leave(int id) {
            return -1;
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        PointsBook book = new PointsBook();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String op = in.next();
            int x = in.nextInt();
            if (op.equals("join")) book.join(x, in.nextInt());
            else if (op.equals("bonus")) book.bonus(x);
            else if (op.equals("get")) out.append(book.get(x)).append('\n');
            else out.append(book.leave(x)).append('\n');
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
