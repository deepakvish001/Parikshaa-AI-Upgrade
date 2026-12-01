import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        DataInputStream in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        int q = (int) nextLong(in), k = (int) nextLong(in);
        // ArrayDeque holds the entries on the screen, oldest first: addLast and pollFirst for
        // the window, pollLast for undo. sum is a long, because k * 10^9 can reach 2 * 10^14.
        ArrayDeque<Long> book = new ArrayDeque<>();
        long sum = 0;
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < q; i++) {
            int op = nextOp(in);
            if (op == 'p') {
                long x = nextLong(in);
                book.addLast(x);
                sum += x;                                                      // viz: pay
                if (book.size() > k) {      // push first, then drop: k entries stay
                    sum -= book.pollFirst();                                   // viz: drop
                }
            } else if (op == 'u') {
                if (!book.isEmpty()) {
                    sum -= book.pollLast();                                    // viz: undo
                }
            } else {
                out.append(sum).append('\n');                                  // viz: total
            }
        }
        System.out.print(out);
    }

    // reads a word and returns its first letter: 'p'ay, 'u'ndo or 't'otal
    static int nextOp(DataInputStream in) throws IOException {
        int c = in.read();
        while (c <= ' ') c = in.read();
        int first = c;
        while (c > ' ') c = in.read();
        return first;
    }

    static long nextLong(DataInputStream in) throws IOException {
        int c = in.read();
        while (c <= ' ') c = in.read();
        long r = 0;
        while (c > ' ') {
            r = r * 10 + (c - '0');
            c = in.read();
        }
        return r;
    }
}
