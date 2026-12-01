import java.io.*;
import java.util.*;

public class Main {
    // Bug: a TreeSet keeps each bid only once. Adding 1500 2 times stores it 1 time, so
    // "remove 1500" in the first sample leaves no 1500 and the 2nd extremes prints 1200 1200.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(br.readLine().trim());
        TreeSet<Integer> board = new TreeSet<>();
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < q; k++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            String op = st.nextToken();
            if (op.equals("extremes")) {
                out.append(board.isEmpty() ? "EMPTY" : board.first() + " " + board.last()).append('\n');
                continue;
            }
            int x = Integer.parseInt(st.nextToken());
            if (op.equals("add")) board.add(x);
            else board.remove(x);
        }
        System.out.print(out);
    }
}
