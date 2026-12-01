import java.io.*;
import java.util.*;

public class Main {
    // Bug: keeps the run length in int and computes run * (run + 1) / 2 in int. A run of more
    // than 46340 boards without a bit makes the product pass 2^31 - 1 and wrap around.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        long total = (long) n * (n + 1) / 2;
        long ans = 0;
        for (int b = 0; b < 30; b++) {
            long zero = 0;
            int run = 0;
            for (int x : a) {
                if (((x >> b) & 1) == 1) {
                    zero += run * (run + 1) / 2;
                    run = 0;
                } else {
                    run++;
                }
            }
            zero += run * (run + 1) / 2;
            ans += (total - zero) << b;
        }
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
