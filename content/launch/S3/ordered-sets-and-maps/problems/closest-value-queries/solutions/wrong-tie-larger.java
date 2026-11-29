import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int q = Integer.parseInt(br.readLine().trim());
        // Bug: on a tie it picks the larger value (< instead of <=). With 4 and 8 on the board,
        // closest 6 prints 8, but the rule says the smaller value, 4, wins a tie.
        TreeSet<Integer> board = new TreeSet<>();
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < q; k++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            String op = st.nextToken();
            int v = Integer.parseInt(st.nextToken());
            if (op.equals("insert")) {
                board.add(v);
            } else if (op.equals("erase")) {
                board.remove(v);
            } else if (board.isEmpty()) {
                out.append("NONE\n");
            } else {
                Integer lo = board.floor(v), hi = board.ceiling(v);
                int best;
                if (lo == null) best = hi;
                else if (hi == null) best = lo;
                else best = ((long) v - lo < (long) hi - v) ? lo : hi;
                out.append(best).append('\n');
            }
        }
        System.out.print(out);
    }
}
