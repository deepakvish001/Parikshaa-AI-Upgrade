import java.io.*;
import java.util.*;

public class Main {
    // Bug: keeps the total and the running block sums in int. With entries up to 10^9 the total
    // passes 2^31 - 1 and wraps around, so the printed number is wrong.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        int total = 0;
        for (int i = 0; i < n; i++) {
            a[i] = in.nextInt();
            total += a[i];
        }
        int cur = a[0], worst = a[0];
        for (int i = 1; i < n; i++) {
            cur = Math.min(a[i], cur + a[i]);
            worst = Math.min(worst, cur);
        }
        int ans = worst < 0 ? total - 2 * worst : total;
        System.out.println(ans);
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
