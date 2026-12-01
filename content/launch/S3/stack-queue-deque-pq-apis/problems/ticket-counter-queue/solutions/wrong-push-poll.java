import java.io.*;
import java.util.*;

public class Main {
    // Bug: join uses push(), which adds at the HEAD of an ArrayDeque, and serve uses poll(),
    // which also takes from the head. Both ends are the same, so this is a stack: the newest
    // person is served first. In the first sample the first serve prints chetan, not asha.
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
        ArrayDeque<String> line = new ArrayDeque<>();
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < q; i++) {
            String cmd = next();
            if (cmd.equals("join")) {
                line.push(next());
            } else if (cmd.equals("serve")) {
                String first = line.poll();
                out.append(first == null ? "NOBODY" : first).append('\n');
            } else {
                out.append(line.size()).append('\n');
            }
        }
        System.out.print(out);
    }
}
