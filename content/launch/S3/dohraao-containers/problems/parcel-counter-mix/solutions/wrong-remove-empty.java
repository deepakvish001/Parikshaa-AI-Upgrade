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

    // Bug: takes with removeFirst() / removeLast() and no empty check. On an empty ArrayDeque
    // they throw NoSuchElementException, so the program crashes instead of printing EMPTY.
    public static void main(String[] args) throws IOException {
        int n = Integer.parseInt(next());
        int q = Integer.parseInt(next());
        ArrayDeque<Integer> line = new ArrayDeque<>();
        for (int i = 0; i < n; i++) line.addLast(Integer.parseInt(next()));
        int flip = 0;
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < q; i++) {
            String cmd = next();
            if (cmd.equals("in") || cmd.equals("urgent")) {
                int x = Integer.parseInt(next());
                if (cmd.equals("in") == (flip == 0)) line.addLast(x);
                else line.addFirst(x);
            } else if (cmd.equals("turn")) {
                flip = 1 - flip;
            } else {
                boolean left = cmd.equals("ship") == (flip == 0);
                int parcel = left ? line.removeFirst() : line.removeLast();
                out.append(parcel).append('\n');
            }
        }
        if (line.isEmpty()) {
            out.append("EMPTY\n");
        } else {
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
