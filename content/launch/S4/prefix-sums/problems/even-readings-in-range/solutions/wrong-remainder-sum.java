import java.io.*;
import java.util.*;

public class Main {
    // Bug: uses the remainder itself as the "is odd" flag, pre[i] = pre[i - 1] + a[i] % 2,
    // and answers (r - l + 1) - odd. For a negative odd reading, a[i] % 2 is -1 in Java,
    // so the odd count goes DOWN and the even count comes out too big.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] odd = new int[n + 1];
        for (int i = 1; i <= n; i++) odd[i] = odd[i - 1] + in.nextInt() % 2;
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < q; k++) {
            int l = in.nextInt(), r = in.nextInt();
            out.append((r - l + 1) - (odd[r] - odd[l - 1])).append('\n');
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

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
