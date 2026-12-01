import java.io.*;
import java.util.*;

public class Main {
    // Bug: keeps the difference arrays and the laddoo counts in int. A seat can get more than
    // 2^31 - 1 laddoos (up to 4 * 10^10), and then the int wraps around to a wrong number.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] e = new int[n + 3];
        for (int k = 0; k < m; k++) {
            int l = in.nextInt(), r = in.nextInt();
            int length = r - l + 1;
            e[l] += 1;
            e[r + 1] -= length + 1;
            e[r + 2] += length;
        }
        StringBuilder out = new StringBuilder();
        int slope = 0, a = 0;
        for (int j = 1; j <= n; j++) {
            slope += e[j];
            a += slope;
            out.append(a).append(j < n ? ' ' : '\n');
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
