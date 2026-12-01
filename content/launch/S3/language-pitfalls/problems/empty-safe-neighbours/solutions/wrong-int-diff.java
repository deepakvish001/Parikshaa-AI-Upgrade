import java.io.*;
import java.util.*;

public class Main {
    static BufferedReader br;
    static StringTokenizer st;

    static String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    // Bug: every value fits in int, so the list is an int[]. But a[i + 1] - a[i] can reach
    // 4 * 10^9 and is computed in int: it wraps, and Math.abs of the wrapped value is wrong.
    public static void main(String[] args) throws IOException {
        br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int q = Integer.parseInt(next());
        StringBuilder out = new StringBuilder();
        for (int j = 1; j <= q; j++) {
            int k = Integer.parseInt(next());
            int[] a = new int[k];
            for (int i = 0; i < k; i++) a[i] = Integer.parseInt(next());
            int best = 0;
            for (int i = 0; i + 1 < k; i++) {
                int d = Math.abs(a[i + 1] - a[i]);
                best = Math.max(best, d);
            }
            out.append(best).append('\n');
        }
        System.out.print(out);
    }
}
