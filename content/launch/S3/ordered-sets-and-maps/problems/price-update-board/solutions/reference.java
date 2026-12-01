import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int q = Integer.parseInt(br.readLine().trim());
        // cur: id -> its price now. board: 1 long per item, price * 2^17 + id, so the TreeSet
        // sorts by price and then by id (id <= 10^5 < 2^17). A new price removes the old key
        // first. priciest is ceiling(top * 2^17): the smallest id among the top price.
        HashMap<Integer, Integer> cur = new HashMap<>();
        TreeSet<Long> board = new TreeSet<>();
        final long MASK = (1L << 17) - 1;
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < q; k++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            String op = st.nextToken();
            if (op.equals("set")) {
                int i = Integer.parseInt(st.nextToken());
                int p = Integer.parseInt(st.nextToken());
                Integer old = cur.put(i, p);
                if (old != null) board.remove(((long) old << 17) | i);
                board.add(((long) p << 17) | i);                               // viz: set
            } else if (board.isEmpty()) {
                out.append("NONE\n");                                          // viz: none
            } else if (op.equals("cheapest")) {
                out.append(board.first() & MASK).append('\n');                 // viz: cheap
            } else {
                long top = board.last() >> 17;
                out.append(board.ceiling(top << 17) & MASK).append('\n');      // viz: pricey
            }
        }
        System.out.print(out);
    }
}
