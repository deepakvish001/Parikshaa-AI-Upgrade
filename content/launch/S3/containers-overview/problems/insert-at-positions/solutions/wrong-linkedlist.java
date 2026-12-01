import java.io.*;
import java.util.*;

public class Main {
    // Bug (speed): picks LinkedList because "insert in the middle is O(1) for a linked list".
    // That is only true once you stand at the right node. add(i, x) first walks to index i,
    // node by node, and get(i) in the print loop walks again every time. With the positions
    // in the middle, each walk is about size / 2 steps: about q^2 / 4 = 6 * 10^8 pointer hops
    // for the inserts and the same again for the prints.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int q = Integer.parseInt(br.readLine().trim());
        LinkedList<Integer> line = new LinkedList<>();
        for (int i = 0; i < q; i++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            int p = Integer.parseInt(st.nextToken());
            int x = Integer.parseInt(st.nextToken());
            line.add(p - 1, x);
        }
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < line.size(); i++) {
            out.append(line.get(i)).append(i + 1 < line.size() ? ' ' : '\n');
        }
        System.out.print(out);
    }
}
