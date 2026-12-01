import java.io.*;
import java.util.*;

public class Main {
    // Bug: undo calls text.pop() without checking isEmpty(). On an empty ArrayDeque, pop()
    // throws NoSuchElementException. The first sample has an undo on an empty text, so the
    // program crashes there.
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
        ArrayDeque<Character> text = new ArrayDeque<>();
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < q; i++) {
            String cmd = next();
            if (cmd.equals("type")) {
                text.push(next().charAt(0));
            } else if (cmd.equals("undo")) {
                text.pop();
            } else if (text.isEmpty()) {
                out.append("EMPTY\n");
            } else {
                Iterator<Character> it = text.descendingIterator();
                while (it.hasNext()) out.append(it.next().charValue());
                out.append('\n');
            }
        }
        System.out.print(out);
    }
}
