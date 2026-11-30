import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int q = Integer.parseInt(br.readLine().trim());
        // TreeSet keeps the values sorted. lower(x) is the largest value < x and ceiling(x) the
        // smallest value >= x; each is null when there is none, and so are lower(lo) and
        // higher(hi) when a side runs out. Keep lo and hi as Integer and test for null before
        // any arithmetic. Distances are long: a gap can be 4 * 10^9.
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
                    out.append("NONE\n");   // viz: none
                    continue;
                }
                Integer lo = vals.lower(x), hi = vals.ceiling(x);
                for (int got = 0; got < k && (lo != null || hi != null); got++) {
                    int w;
                    if (hi == null || (lo != null && (long) x - lo <= (long) hi - x)) {
                        w = lo;
                        lo = vals.lower(lo);
                    } else {
                        w = hi;
                        hi = vals.higher(hi);
                    }
                    if (got > 0) out.append(' ');
                    out.append(w);   // viz: pick
                }
                out.append('\n');   // viz: line
            }
        }
        System.out.print(out);
    }
}
