import java.io.*;
import java.util.*;

public class Main {
    // Bug: C and every amount fit in an int, so the level and the spill total are
    // int too. But level + v can reach 4 * 10^9 and wraps to a negative number
    // before the check against C, and the total can reach 10^14.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        StringTokenizer st = new StringTokenizer(br.readLine());
        int n = Integer.parseInt(st.nextToken());
        int cap = Integer.parseInt(st.nextToken());
        int level = Integer.parseInt(st.nextToken());
        long[] t = new long[n];
        int[] v = new int[n];
        boolean[] in = new boolean[n];
        Integer[] order = new Integer[n];
        for (int i = 0; i < n; i++) {
            st = new StringTokenizer(br.readLine());
            t[i] = Long.parseLong(st.nextToken());
            in[i] = st.nextToken().equals("IN");
            v[i] = Integer.parseInt(st.nextToken());
            order[i] = i;
        }
        Arrays.sort(order, (a, b) -> Long.compare(t[a], t[b]));
        int spilled = 0;
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < n; k++) {
            int e = order[k];
            if (in[e]) {
                level += v[e];
                if (level > cap) {
                    spilled += level - cap;
                    level = cap;
                }
            } else {
                level -= v[e];
                if (level < 0) level = 0;
            }
            out.append(level).append('\n');
        }
        out.append(spilled).append('\n');
        System.out.print(out);
    }
}
