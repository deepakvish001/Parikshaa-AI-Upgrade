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
        // PriorityQueue is a MIN-heap by default (natural order), so no comparator is needed.
        // If you do write one, use Integer.compare(a, b), never a - b: with values near
        // 2 * 10^9 the difference overflows int. poll() returns null when empty.
        PriorityQueue<Integer> heap = new PriorityQueue<>();
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < q; i++) {
            String cmd = next();
            if (cmd.equals("push")) {
                int x = Integer.parseInt(next());
                heap.offer(x);                                                 // viz: push
            } else {
                Integer smallest = heap.poll();
                if (smallest != null) {
                    out.append(smallest.intValue()).append('\n');              // viz: pop
                } else {
                    out.append("EMPTY\n");                                     // viz: empty
                }
            }
        }
        System.out.print(out);
    }
}
