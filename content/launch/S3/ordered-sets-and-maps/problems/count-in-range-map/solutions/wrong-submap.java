import java.io.*;
import java.util.*;

public class Main {
    // Bug: cnt.subMap(l, r) with 2 arguments is [l, r): it leaves out the key r. The boxes that
    // weigh exactly r are lost, and count 50 50 is always 0.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int q = Integer.parseInt(br.readLine().trim());
        TreeMap<Integer, Integer> cnt = new TreeMap<>();
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < q; k++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            String op = st.nextToken();
            if (op.equals("add")) {
                cnt.merge(Integer.parseInt(st.nextToken()), 1, Integer::sum);
            } else {
                int l = Integer.parseInt(st.nextToken());
                int r = Integer.parseInt(st.nextToken());
                long total = 0;
                for (int c : cnt.subMap(l, r).values()) total += c;
                out.append(total).append('\n');
            }
        }
        System.out.print(out);
    }
}
