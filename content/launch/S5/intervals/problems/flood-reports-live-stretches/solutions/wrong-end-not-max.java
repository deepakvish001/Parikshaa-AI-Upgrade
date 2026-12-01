import java.io.*;
import java.util.*;

public class Main {
    // Wrong: when a report joins stretches, it keeps the report's own end r as the new end,
    // without taking the max with the joined stretches' ends. A report that lies inside a
    // long stretch cuts that stretch short.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StreamTokenizer st = new StreamTokenizer(br);
        st.nextToken();
        int n = (int) st.nval;
        TreeMap<Integer, Integer> blocks = new TreeMap<>();
        long total = 0;
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < n; k++) {
            st.nextToken();
            int l = (int) st.nval;
            st.nextToken();
            int r = (int) st.nval;
            int origR = r;
            Map.Entry<Integer, Integer> e;
            while ((e = blocks.floorEntry(r)) != null && e.getValue() >= l) {
                l = Math.min(l, e.getKey());
                total -= e.getValue() - e.getKey();
                blocks.remove(e.getKey());
            }
            r = origR;
            blocks.put(l, r);
            total += r - l;
            out.append(blocks.size()).append(' ').append(total).append('\n');
        }
        System.out.print(out);
    }
}
