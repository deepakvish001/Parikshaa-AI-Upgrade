import java.io.*;
import java.util.*;

public class Main {
    static DataInputStream in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));

    static String next() throws IOException {
        StringBuilder sb = new StringBuilder();
        int b = in.read();
        while (b == ' ' || b == '\n' || b == '\r') b = in.read();
        while (b != -1 && b != ' ' && b != '\n' && b != '\r') {
            sb.append((char) b);
            b = in.read();
        }
        return sb.toString();
    }

    public static void main(String[] args) throws IOException {
        int n = Integer.parseInt(next());
        int q = Integer.parseInt(next());
        // ArrayDeque works at both ends in O(1). flip == 0: the first end is the front of the line.
        // flip == 1: the line was turned, so the last end is the front. A turn only changes flip.
        ArrayDeque<Integer> line = new ArrayDeque<>();
        for (int i = 0; i < n; i++) line.addLast(Integer.parseInt(next()));
        int flip = 0;                                                          // viz: start
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < q; i++) {
            String cmd = next();
            if (cmd.equals("in") || cmd.equals("urgent")) {
                int x = Integer.parseInt(next());
                if (cmd.equals("in") == (flip == 0)) {
                    line.addLast(x);                                           // viz: right
                } else {
                    line.addFirst(x);                                          // viz: left
                }
            } else if (cmd.equals("turn")) {
                flip = 1 - flip;                                               // viz: turn
            } else {
                // pollFirst / pollLast return null on an empty deque; removeFirst would throw.
                boolean left = cmd.equals("ship") == (flip == 0);
                Integer parcel = left ? line.pollFirst() : line.pollLast();
                if (parcel == null) {
                    out.append("EMPTY\n");                                     // viz: empty
                } else if (left) {
                    out.append(parcel.intValue()).append('\n');                // viz: take-left
                } else {
                    out.append(parcel.intValue()).append('\n');                // viz: take-right
                }
            }
        }
        if (line.isEmpty()) {
            out.append("EMPTY\n");
        } else {
            // iterator() goes first to last, descendingIterator() last to first.
            Iterator<Integer> it = flip == 0 ? line.iterator() : line.descendingIterator();
            boolean first = true;
            while (it.hasNext()) {
                if (!first) out.append(' ');
                out.append(it.next().intValue());
                first = false;
            }
            out.append('\n');
        }
        System.out.print(out);
    }
}
