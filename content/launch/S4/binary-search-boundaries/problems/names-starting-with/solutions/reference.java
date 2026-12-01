import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        String[] a = new String[n];   // the diary names in dictionary order
        for (int i = 0; i < n; i++) a[i] = in.next();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String p = in.next();
            String end = p + '{';   // '{' is the character right after 'z', so every name starting with p is < end
            // first true: the first index whose name is >= p (n if none)
            int lo = 0, hi = n - 1, L = n;
            while (lo <= hi) {
                int mid = lo + (hi - lo) / 2;
                if (a[mid].compareTo(p) >= 0) {
                    L = mid;
                    hi = mid - 1;
                } else {
                    lo = mid + 1;
                }
            }
            // first true: the first index whose name is >= end (n if none)
            lo = 0; hi = n - 1;   // viz: first
            int R = n;
            while (lo <= hi) {
                int mid = lo + (hi - lo) / 2;
                if (a[mid].compareTo(end) >= 0) {
                    R = mid;
                    hi = mid - 1;
                } else {
                    lo = mid + 1;
                }
            }
            int cnt = R - L;   // viz: count
            out.append(cnt).append('\n');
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
