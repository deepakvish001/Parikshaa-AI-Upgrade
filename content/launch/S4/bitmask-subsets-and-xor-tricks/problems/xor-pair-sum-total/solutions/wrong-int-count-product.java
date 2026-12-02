import java.io.*;
import java.util.*;

public class Main {
    // Bug: keeps ones and zeros in int and multiplies them as int. With 1.5 * 10^5 values,
    // ones * zeros reaches about 5.6 * 10^9, which wraps around before it is turned into a long.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        long total = 0;
        for (int b = 0; b < 30; b++) {
            int ones = 0;
            for (int x : a) ones += (x >> b) & 1;
            int zeros = n - ones;
            total += (long) (ones * zeros) << b;
        }
        System.out.println(total);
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
