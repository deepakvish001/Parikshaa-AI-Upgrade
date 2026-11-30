import java.io.*;
import java.util.*;

public class Main {
    // Bug: priciest takes board.last(). The keys sort by price and then by id, so last() is the
    // top price with the LARGEST id. When 2 items share the top price it names the wrong one.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int q = Integer.parseInt(br.readLine().trim());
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
                board.add(((long) p << 17) | i);
            } else if (board.isEmpty()) {
                out.append("NONE\n");
            } else if (op.equals("cheapest")) {
                out.append(board.first() & MASK).append('\n');
            } else {
                out.append(board.last() & MASK).append('\n');
            }
        }
        System.out.print(out);
    }
}
