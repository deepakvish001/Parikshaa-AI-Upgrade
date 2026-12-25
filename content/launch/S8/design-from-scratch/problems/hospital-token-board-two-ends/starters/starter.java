import java.io.*;
import java.util.*;

public class Main {
    static class TokenBoard {

        TokenBoard(int room) {
        }

        int pushLeft(int x) {
            return -1;
        }

        int pushRight(int x) {
            return -1;
        }

        int popLeft() {
            return -1;
        }

        int popRight() {
            return -1;
        }

        long total() {
            return 0;
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        TokenBoard board = new TokenBoard(in.nextInt());
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String op = in.next();
            if (op.equals("pushleft")) out.append(board.pushLeft(in.nextInt()));
            else if (op.equals("pushright")) out.append(board.pushRight(in.nextInt()));
            else if (op.equals("popleft")) out.append(board.popLeft());
            else if (op.equals("popright")) out.append(board.popRight());
            else out.append(board.total());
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
