import java.io.*;
import java.util.*;

public class Main {
    static BufferedReader br;
    static StringTokenizer st;

    static String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    // Contest mistake: subtracts pre[l] instead of pre[l - 1], so day l itself is left out.
    public static void main(String[] args) throws IOException {
        br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int n = Integer.parseInt(next()), q = Integer.parseInt(next());
        long[] pre = new long[n + 1];
        int[] wet = new int[n + 1];
        for (int i = 1; i <= n; i++) {
            long x = Long.parseLong(next());
            pre[i] = pre[i - 1] + x;
            wet[i] = wet[i - 1] + (x > 0 ? 1 : 0);
        }
        StringBuilder out = new StringBuilder();
        for (int j = 0; j < q; j++) {
            int l = Integer.parseInt(next()), r = Integer.parseInt(next());
            long total = pre[r] - pre[l];
            int days = wet[r] - wet[l];
            long avg = days > 0 ? total / days : 0;
            out.append(total).append(' ').append(avg).append('\n');
        }
        System.out.print(out);
    }
}
