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
        // Queue<String> backed by ArrayDeque: offer adds at the back (tail), poll removes the
        // front (head). poll() returns null on an empty queue, so test for null before printing.
        Queue<String> line = new ArrayDeque<>();
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < q; i++) {
            String cmd = next();
            if (cmd.equals("join")) {
                String name = next();
                line.offer(name);                                              // viz: join
            } else if (cmd.equals("serve")) {
                String first = line.poll();
                if (first == null) {
                    out.append("NOBODY\n");                                    // viz: nobody
                } else {
                    out.append(first).append('\n');                            // viz: serve
                }
            } else {
                out.append(line.size()).append('\n');                          // viz: size
            }
        }
        System.out.print(out);
    }
}
