import java.io.*;
import java.util.*;

public class Main {
    // Bug: draws call removeFirst() / removeLast() without checking for an empty deck. Unlike
    // pollFirst / pollLast, these throw NoSuchElementException on an empty ArrayDeque. The
    // second sample draws more cards than the deck holds, so the program crashes there.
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
        ArrayDeque<Integer> deck = new ArrayDeque<>();
        for (int i = 0; i < n; i++) deck.addLast(Integer.parseInt(next()));
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < q; i++) {
            String cmd = next();
            if (cmd.equals("top")) deck.addFirst(Integer.parseInt(next()));
            else if (cmd.equals("bottom")) deck.addLast(Integer.parseInt(next()));
            else if (cmd.equals("draw-top")) out.append(deck.removeFirst().intValue()).append('\n');
            else out.append(deck.removeLast().intValue()).append('\n');
        }
        if (deck.isEmpty()) out.append("EMPTY\n");
        else {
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
