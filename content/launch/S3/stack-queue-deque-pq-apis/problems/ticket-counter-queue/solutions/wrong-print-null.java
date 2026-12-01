import java.io.*;
import java.util.*;

public class Main {
    // Bug: serve appends line.poll() straight to the output. On an empty queue poll() returns
    // null, and StringBuilder.append(null) writes the 4 letters "null" instead of NOBODY. The
    // second sample starts with a serve on an empty line.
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
        Queue<String> line = new ArrayDeque<>();
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < q; i++) {
            String cmd = next();
            if (cmd.equals("join")) {
                line.offer(next());
            } else if (cmd.equals("serve")) {
                out.append(line.poll()).append('\n');
            } else {
                out.append(line.size()).append('\n');
            }
        }
        System.out.print(out);
    }
}
