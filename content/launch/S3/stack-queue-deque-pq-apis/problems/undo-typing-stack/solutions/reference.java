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
        int q = Integer.parseInt(next());
        // ArrayDeque is Java's stack: push puts on the top, pop takes the top off. Avoid the old
        // java.util.Stack class (synchronised, and it extends Vector). pop() on an empty deque
        // throws NoSuchElementException, so undo checks isEmpty() first.
        ArrayDeque<Character> text = new ArrayDeque<>();
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < q; i++) {
            String cmd = next();
            if (cmd.equals("type")) {
                char c = next().charAt(0);
                text.push(c);                                                  // viz: type
            } else if (cmd.equals("undo")) {
                if (!text.isEmpty()) {
                    text.pop();                                                // viz: undo
                } else {
                    continue;                                                  // viz: skip
                }
            } else if (text.isEmpty()) {
                out.append("EMPTY\n");                                         // viz: print
            } else {
                // The top of the stack is the last letter, so read from the bottom up.
                Iterator<Character> it = text.descendingIterator();
                while (it.hasNext()) out.append(it.next().charValue());
                out.append('\n');                                              // viz: print
            }
        }
        System.out.print(out);
    }
}
