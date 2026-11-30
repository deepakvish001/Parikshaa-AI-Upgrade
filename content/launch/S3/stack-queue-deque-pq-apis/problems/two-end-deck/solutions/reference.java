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
        // ArrayDeque works at both ends in O(1). Its first end (head) is the top of the deck.
        // pollFirst / pollLast return null on an empty deque, so check for null before printing.
        ArrayDeque<Integer> deck = new ArrayDeque<>();
        for (int i = 0; i < n; i++) deck.addLast(Integer.parseInt(next()));
        int size = deck.size();                                                // viz: start
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < q; i++) {
            String cmd = next();
            if (cmd.equals("top")) {
                int x = Integer.parseInt(next());
                deck.addFirst(x);                                              // viz: top
            } else if (cmd.equals("bottom")) {
                int x = Integer.parseInt(next());
                deck.addLast(x);                                               // viz: bottom
            } else {
                Integer card = cmd.equals("draw-top") ? deck.pollFirst() : deck.pollLast();
                if (card == null) {
                    out.append("NONE\n");                                      // viz: none
                } else if (cmd.equals("draw-top")) {
                    out.append(card.intValue()).append('\n');                  // viz: draw-top
                } else {
                    out.append(card.intValue()).append('\n');                  // viz: draw-bottom
                }
            }
        }
        if (deck.isEmpty()) {
            out.append("EMPTY\n");
        } else {
            // The iterator goes from the head (top) to the tail (bottom).
            boolean first = true;
            for (int c : deck) {
                if (!first) out.append(' ');
                out.append(c);
                first = false;
            }
            out.append('\n');
        }
        System.out.print(out);
    }
}
