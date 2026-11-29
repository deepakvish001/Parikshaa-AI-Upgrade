import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int q = Integer.parseInt(br.readLine().trim());
        // Java has no multiset. TreeMap<Integer, Integer> maps a price to its number of tickets.
        // higherKey(x) is the smallest price > x, or null when there is none.
        TreeMap<Integer, Integer> desk = new TreeMap<>();
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < q; k++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            String op = st.nextToken();
            int x = Integer.parseInt(st.nextToken());
            if (op.equals("add")) {
                desk.merge(x, 1, Integer::sum);                                // viz: add
            } else if (op.equals("sell")) {
                Integer c = desk.get(x);
                if (c == null) {
                    out.append("NO\n");                                        // viz: nosale
                } else {
                    if (c == 1) desk.remove(x);
                    else desk.put(x, c - 1);
                    out.append("YES\n");                                       // viz: sold
                }
            } else if (op.equals("count")) {
                out.append(desk.getOrDefault(x, 0)).append('\n');              // viz: count
            } else {
                Integer up = desk.higherKey(x);
                out.append(up == null ? "NONE" : up.toString()).append('\n');  // viz: above
            }
        }
        System.out.print(out);
    }
}
