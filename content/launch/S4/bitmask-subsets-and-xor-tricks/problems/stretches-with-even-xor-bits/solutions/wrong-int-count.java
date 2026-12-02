import java.io.*;
import java.util.*;

public class Main {
    // Bug: keeps the prefix counts and the products in int. A query over 2 * 10^5 wagons has
    // z * (z - 1) up to about 4 * 10^10, far past 2^31 - 1, and the int wraps around.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] cz = new int[n + 2];
        cz[1] = 1;
        int p = 0;
        for (int i = 0; i < n; i++) {
            p ^= Integer.bitCount(in.nextInt()) & 1;
            cz[i + 2] = cz[i + 1] + (1 - p);
        }
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            int l = in.nextInt(), r = in.nextInt();
            int m = r - l + 2;
            int z = cz[r + 2] - cz[l];
            int o = m - z;
            out.append(z * (z - 1) / 2 + o * (o - 1) / 2).append(' ').append(z * o).append('\n');
        }
        System.out.print(out);
    }
}

class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }
}
