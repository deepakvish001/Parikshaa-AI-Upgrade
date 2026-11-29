import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(br.readLine().trim());
        // Java has no multiset. A TreeMap from bid to its number of copies does the job: the keys
        // stay sorted, firstKey() is the smallest bid and lastKey() the largest. A key leaves the
        // map only when its last copy is removed.
        TreeMap<Integer, Integer> board = new TreeMap<>();
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < q; k++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            String op = st.nextToken();
            if (op.equals("extremes")) {
                String line = board.isEmpty() ? "EMPTY" : board.firstKey() + " " + board.lastKey();
                out.append(line).append('\n');                                 // viz: show
                continue;
            }
            int x = Integer.parseInt(st.nextToken());
            if (op.equals("add")) {
                board.merge(x, 1, Integer::sum);                               // viz: add
            } else {
                int c = board.get(x);
                if (c == 1) board.remove(x);
                else board.put(x, c - 1);                                      // viz: remove
            }
        }
        System.out.print(out);
    }
}
