import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken();
        int q = (int) in.nval;
        // ArrayList: add(x) appends at the end, remove(size() - 1) and get(size() - 1) work on the end, all O(1).
        ArrayList<Integer> items = new ArrayList<>(q);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < q; i++) {
            in.nextToken();
            String op = in.sval;
            if (op.equals("add")) {
                in.nextToken();
                int x = (int) in.nval;
                items.add(x);                                                      // viz: add
            } else if (op.equals("undo")) {
                if (!items.isEmpty()) {
                    items.remove(items.size() - 1);                                // viz: undo
                }
            } else {
                out.append(items.isEmpty() ? "EMPTY" : items.get(items.size() - 1)).append('\n');   // viz: last
            }
        }
        System.out.print(out);
    }
}
