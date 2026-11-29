import java.io.*;
import java.util.*;

public class Main {
    // Bug: uses ArrayDeque.push(x) for pb, as if push meant "add at the back". In Java, push is
    // addFirst: the deque works as a stack whose top is the FRONT, so every pb lands at the wrong end.
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken();
        int q = (int) in.nval;
        ArrayDeque<Integer> line = new ArrayDeque<>();
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < q; i++) {
            in.nextToken();
            String op = in.sval;
            if (op.equals("pf")) {
                in.nextToken();
                line.addFirst((int) in.nval);
            } else if (op.equals("pb")) {
                in.nextToken();
                line.push((int) in.nval);
            } else {
                Integer v = op.equals("of") ? line.pollFirst() : line.pollLast();
                out.append(v == null ? "EMPTY" : v.toString()).append('\n');
            }
        }
        System.out.print(out);
    }
}
