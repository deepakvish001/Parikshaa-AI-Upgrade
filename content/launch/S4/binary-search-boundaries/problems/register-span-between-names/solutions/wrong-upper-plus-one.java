import java.io.*;
import java.util.*;

// Wrong: finds u, the first line whose name is > y (an upper bound), and then counts u - f + 1 as if
// u were the last line of y. u is 1 line past it, so every answer with both names present is 1 too big.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        String[] a = new String[n];
        for (int i = 0; i < n; i++) a[i] = in.next();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String x = in.next(), y = in.next();
            int lo = 0, hi = n - 1, f = n;
            while (lo <= hi) {
                int mid = lo + (hi - lo) / 2;
                if (a[mid].compareTo(x) >= 0) { f = mid; hi = mid - 1; } else lo = mid + 1;
            }
            lo = 0;
            hi = n - 1;
            int u = n;
            while (lo <= hi) {
                int mid = lo + (hi - lo) / 2;
                if (a[mid].compareTo(y) > 0) { u = mid; hi = mid - 1; } else lo = mid + 1;
            }
            boolean hasX = f < n && a[f].equals(x);
            boolean hasY = u > 0 && a[u - 1].equals(y);
            out.append(hasX && hasY ? u - f + 1 : 0).append('\n');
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
