import java.io.*;
import java.util.*;

public class Main {
    static class TokenBoard {
        private int k, head = 0, held = 0;
        private long sum = 0;
        private int[] ring;

        TokenBoard(int room) {
            k = room;
            ring = new int[room];
        }

        int pushLeft(int x) {
            int out = -1;
            if (held == k) out = popRight();
            head = (head + k - 1) % k;
            ring[head] = x;
            held++;
            sum += x;  // viz: left
            return out;
        }

        int pushRight(int x) {
            int out = -1;
            if (held == k) out = popLeft();
            int place = (head + held) % k;
            ring[place] = x;
            held++;
            sum += x;  // viz: right
            return out;
        }

        int popLeft() {
            if (held == 0) return -1;
            int x = ring[head];
            head = (head + 1) % k;
            held--;
            sum -= x;  // viz: takeleft
            return x;
        }

        int popRight() {
            if (held == 0) return -1;
            int x = ring[(head + held - 1) % k];
            held--;
            sum -= x;  // viz: takeright
            return x;
        }

        long total() {
            return sum;  // viz: ask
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
