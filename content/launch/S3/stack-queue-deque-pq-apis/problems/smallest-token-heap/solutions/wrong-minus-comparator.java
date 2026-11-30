import java.io.*;
import java.util.*;

public class Main {
    // Bug: the comparator (a, b) -> a - b overflows. For a = -2 * 10^9 and b = 2 * 10^9 the
    // true difference is -4 * 10^9, but in int it wraps to 294967296, a positive number, so
    // the heap thinks -2 * 10^9 is the bigger one. The second sample pops 2000000000 first.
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
        PriorityQueue<Integer> heap = new PriorityQueue<>((a, b) -> a - b);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < q; i++) {
            String cmd = next();
            if (cmd.equals("push")) {
                heap.offer(Integer.parseInt(next()));
            } else {
                Integer smallest = heap.poll();
                out.append(smallest == null ? "EMPTY" : String.valueOf(smallest)).append('\n');
            }
        }
        System.out.print(out);
    }
}
