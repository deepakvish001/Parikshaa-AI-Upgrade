import java.io.*;
import java.util.*;

public class Main {
    // Bug: LinkedList has O(1) ends, but get(i) walks node by node from the nearer end.
    // 50000 gets near the middle of 10^5 items walk about 2.5 * 10^9 nodes.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int q = Integer.parseInt(br.readLine().trim());
        LinkedList<Integer> list = new LinkedList<>();
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < q; k++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            String op = st.nextToken();
            if (op.equals("pf")) list.addFirst(Integer.parseInt(st.nextToken()));
            else if (op.equals("pb")) list.addLast(Integer.parseInt(st.nextToken()));
            else if (op.equals("get")) out.append(list.get(Integer.parseInt(st.nextToken()) - 1)).append('\n');
            else if (op.equals("of")) list.removeFirst();
            else list.removeLast();
        }
        System.out.print(out);
    }
}
