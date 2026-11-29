import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken();
        int q = (int) in.nval;
        // ArrayDeque is a ring buffer: addFirst, addLast, pollFirst and pollLast are all O(1).
        // pollFirst/pollLast return null on an empty deque (removeFirst/removeLast would throw).
        ArrayDeque<Integer> line = new ArrayDeque<>();
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < q; i++) {
            in.nextToken();
            String op = in.sval;
            if (op.equals("pf")) {
                in.nextToken();
                int x = (int) in.nval;
                line.addFirst(x);                                                // viz: pf
            } else if (op.equals("pb")) {
                in.nextToken();
                int x = (int) in.nval;
                line.addLast(x);                                                 // viz: pb
            } else if (op.equals("of")) {
                Integer v = line.pollFirst();
                out.append(v == null ? "EMPTY" : v.toString()).append('\n');     // viz: of
            } else {
                Integer v = line.pollLast();
                out.append(v == null ? "EMPTY" : v.toString()).append('\n');     // viz: ob
            }
        }
        System.out.print(out);
    }
}
