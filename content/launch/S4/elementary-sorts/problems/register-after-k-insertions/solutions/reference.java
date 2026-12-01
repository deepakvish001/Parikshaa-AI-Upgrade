import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        // After k steps of insertion sort, the first k + 1 sheets are in sorted order and the
        // sheets after them have not been touched. So sort only that prefix.
        int[] pre = Arrays.copyOfRange(a, 0, k + 1);
        int[] res = new int[n];
        int len = 0;
        Arrays.sort(pre);  // viz: sorted
        for (int x : pre) {
            res[len++] = x;  // viz: put
        }
        for (int i = k + 1; i < n; i++) {
            res[len++] = a[i];  // viz: keep
        }
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            if (i > 0) out.append(' ');
            out.append(res[i]);
        }
        System.out.println(out);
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
