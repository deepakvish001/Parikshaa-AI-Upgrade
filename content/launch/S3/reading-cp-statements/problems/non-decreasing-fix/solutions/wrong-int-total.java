import java.io.*;
import java.util.*;

public class Main {
    static BufferedReader br;
    static StringTokenizer st;

    static String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    // Bug: every height fits in an int, so the totals are kept in int too. On sample 2
    // (1000000000 1 1 1) the ramp total is 2999999997 > 2147483647: it wraps to a
    // negative number.
    public static void main(String[] args) throws IOException {
        br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int t = Integer.parseInt(next());
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = Integer.parseInt(next());
            int flat = Integer.parseInt(next());
            int step = flat;
            int costFlat = 0, costStep = 0;
            for (int i = 1; i < n; i++) {
                int h = Integer.parseInt(next());
                flat = Math.max(h, flat);
                step = Math.max(h, step + 1);
                costFlat += flat - h;
                costStep += step - h;
            }
            out.append(costFlat).append(' ').append(costStep).append('\n');
        }
        System.out.print(out);
    }
}
