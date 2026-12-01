import java.io.*;
import java.util.*;

// Mistake: carries the prefix-sum habit "rest = total - block" over to XOR. XOR is not
// addition: the rest is total ^ block, and total - block can even be negative.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] px = new int[n + 1];
        for (int i = 1; i <= n; i++) px[i] = px[i - 1] ^ in.nextInt();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < q; k++) {
            int l = in.nextInt(), r = in.nextInt();
            int inside = px[r] ^ px[l - 1];
            out.append(inside).append(' ').append(px[n] - inside).append('\n');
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
