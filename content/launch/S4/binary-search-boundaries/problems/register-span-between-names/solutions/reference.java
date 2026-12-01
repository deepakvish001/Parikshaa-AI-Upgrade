import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        String[] a = new String[n];   // the names of the sorted book; compareTo is dictionary order
        for (int i = 0; i < n; i++) a[i] = in.next();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String x = in.next(), y = in.next();
            // first true: the first line whose name is >= x (n if there is none)
            int lo = 0, hi = n - 1, f = n;
            while (lo <= hi) {
                int mid = lo + (hi - lo) / 2;
                if (a[mid].compareTo(x) >= 0) {
                    f = mid;
                    hi = mid - 1;
                } else {
                    lo = mid + 1;
                }
            }
            // last true: the last line whose name is <= y (-1 if there is none)
            lo = 0;
            hi = n - 1;
            int l = -1;
            while (lo <= hi) {
                int mid = lo + (hi - lo) / 2;
                if (a[mid].compareTo(y) <= 0) {
                    l = mid;
                    lo = mid + 1;
                } else {
                    hi = mid - 1;
                }
            }
            boolean hasX = f < n && a[f].equals(x);   // viz: bounds
            boolean hasY = l >= 0 && a[l].equals(y);
            int ans = (hasX && hasY) ? l - f + 1 : 0;
            out.append(ans).append('\n');   // viz: answer
        }
        System.out.print(out);
    }
}

// Reads words fast. You only call in.next() / in.nextInt().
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
