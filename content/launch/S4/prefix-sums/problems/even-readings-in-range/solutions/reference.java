import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        // a[1..n] are the hours; a[0] is unused, so hour i is a[i].
        int[] a = new int[n + 1], ev = new int[n + 1], pre = new int[n + 1];
        for (int i = 1; i <= n; i++) a[i] = in.nextInt();
        // ev[i] = 1 if reading i is even. In Java, -7 % 2 is -1, never 1, so test "== 0".
        // pre[i] = how many of the readings 1..i are even; it is at most n, so int is enough.
        for (int i = 1; i <= n; i++) {
            ev[i] = (a[i] % 2 == 0) ? 1 : 0;
            pre[i] = pre[i - 1] + ev[i];   // viz: build
        }
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < q; k++) {
            int l = in.nextInt(), r = in.nextInt();
            int cnt = pre[r] - pre[l - 1];
            out.append(cnt).append('\n');   // viz: answer
        }
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
