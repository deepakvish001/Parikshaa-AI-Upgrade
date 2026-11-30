import java.io.*;
import java.util.*;

public class Main {
    // Bug: tests hi for null but forgets that lo can be null too. When nothing in the set is
    // smaller than x (or the left side runs out during the walk), lower() returns null, and
    // x - lo unboxes that null: NullPointerException, a runtime error.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int q = Integer.parseInt(br.readLine().trim());
        TreeSet<Integer> vals = new TreeSet<>();
        StringBuilder out = new StringBuilder();
        for (int t = 0; t < q; t++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            String op = st.nextToken();
            int x = Integer.parseInt(st.nextToken());
            if (op.equals("insert")) {
                vals.add(x);
            } else if (op.equals("erase")) {
                vals.remove(x);
            } else {
                int k = Integer.parseInt(st.nextToken());
                if (vals.isEmpty()) {
                    out.append("NONE\n");
                    continue;
                }
                int take = Math.min(k, vals.size());
                Integer lo = vals.lower(x), hi = vals.ceiling(x);
                for (int got = 0; got < take; got++) {
                    int w;
                    if (hi == null || (long) x - lo <= (long) hi - x) {
                        w = lo;
                        lo = vals.lower(lo);
                    } else {
                        w = hi;
                        hi = vals.higher(hi);
                    }
                    if (got > 0) out.append(' ');
                    out.append(w);
                }
                out.append('\n');
            }
        }
        System.out.print(out);
    }
}
