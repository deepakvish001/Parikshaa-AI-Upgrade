import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int q = Integer.parseInt(br.readLine().trim());
        // TreeSet keeps the board sorted. floor(v) is the largest value <= v and ceiling(v) the
        // smallest value >= v; each is null when there is none. Distances go in long, because a
        // gap can be 4 * 10^9.
        TreeSet<Integer> board = new TreeSet<>();
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < q; k++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            String op = st.nextToken();
            int v = Integer.parseInt(st.nextToken());
            if (op.equals("insert")) {
                board.add(v);                                                  // viz: insert
            } else if (op.equals("erase")) {
                board.remove(v);                                               // viz: erase
            } else if (board.isEmpty()) {
                out.append("NONE\n");                                          // viz: none
            } else {
                Integer lo = board.floor(v), hi = board.ceiling(v);
                int best;
                if (lo == null) best = hi;
                else if (hi == null) best = lo;
                else best = ((long) v - lo <= (long) hi - v) ? lo : hi;
                out.append(best).append('\n');                                 // viz: pick
            }
        }
        System.out.print(out);
    }
}
