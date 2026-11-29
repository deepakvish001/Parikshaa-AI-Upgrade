import java.io.*;
import java.util.*;

public class Main {
    // Bug: every second fits in an int, so the whole program uses int, the total too. A block
    // from -2 * 10^9 to 2 * 10^9 has 4 * 10^9 + 1 seconds; r - l + 1 and the total pass
    // 2^31 - 1 = 2147483647 and wrap around to a negative number.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int n = Integer.parseInt(br.readLine().trim());
        TreeMap<Integer, Integer> blocks = new TreeMap<>();
        int total = 0;
        StringBuilder out = new StringBuilder();
        for (int t = 0; t < n; t++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            int l = Integer.parseInt(st.nextToken()), r = Integer.parseInt(st.nextToken());
            int from = l;
            Map.Entry<Integer, Integer> before = blocks.floorEntry(l);
            if (before != null && before.getValue() >= l - 1) from = before.getKey();
            Iterator<Map.Entry<Integer, Integer>> it = blocks.tailMap(from, true).entrySet().iterator();
            while (it.hasNext()) {
                Map.Entry<Integer, Integer> e = it.next();
                int s = e.getKey(), f = e.getValue();
                if (s > r + 1) break;
                l = Math.min(l, s);
                r = Math.max(r, f);
                total -= f - s + 1;
                it.remove();
            }
            blocks.put(l, r);
            total += r - l + 1;
            out.append(blocks.size()).append(' ').append(total).append('\n');
        }
        System.out.print(out);
    }
}
