import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int q = Integer.parseInt(br.readLine().trim());
        // TreeMap<Integer, Integer> weight -> number of boxes. subMap(l, true, r, true) is a view
        // of the keys in [l, r] (both ends included); walking it visits at most 1000 keys.
        TreeMap<Integer, Integer> cnt = new TreeMap<>();
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < q; k++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            String op = st.nextToken();
            if (op.equals("add")) {
                int x = Integer.parseInt(st.nextToken());
                cnt.merge(x, 1, Integer::sum);                                 // viz: add
            } else {
                int l = Integer.parseInt(st.nextToken());
                int r = Integer.parseInt(st.nextToken());
                long total = 0;
                for (int c : cnt.subMap(l, true, r, true).values()) total += c;
                out.append(total).append('\n');                                // viz: count
            }
        }
        System.out.print(out);
    }
}
