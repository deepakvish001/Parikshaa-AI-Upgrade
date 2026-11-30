import java.io.*;
import java.util.*;

public class Main {
    // Bug: keeps the stock and its prefix sum in int. Each shelf fits, but the total of many shelves
    // passes 2^31 - 1, wraps around and prints a wrong (often negative) number.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), q = in.nextInt();
        int[] a = new int[n + 1];
        for (int i = 1; i <= n; i++) a[i] = in.nextInt();
        int[] d = new int[n + 2];
        while (m-- > 0) {
            int l = in.nextInt(), r = in.nextInt(), x = in.nextInt();
            d[l] += x;
            d[r + 1] -= x;
        }
        int[] pre = new int[n + 1];
        int add = 0;
        for (int i = 1; i <= n; i++) {
            add += d[i];
            pre[i] = pre[i - 1] + a[i] + add;
        }
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            int l = in.nextInt(), r = in.nextInt();
            out.append(pre[r] - pre[l - 1]).append('\n');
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
