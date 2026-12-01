import java.io.*;
import java.util.*;

public class Main {
    // Bug: grows the answer outwards from x with 2 pointers and prints the stalls in the order it picks
    // them, nearest first. The set is right, but the statement asks for increasing position.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            long x = in.nextLong();
            int k = in.nextInt();
            int lo = 0, hi = n - 1, first = n;   // first index with a[i] >= x, or n
            while (lo <= hi) {
                int mid = lo + (hi - lo) / 2;
                if (a[mid] >= x) {
                    first = mid;
                    hi = mid - 1;
                } else {
                    lo = mid + 1;
                }
            }
            int r = first, l = first - 1;
            for (int t = 0; t < k; t++) {
                boolean takeLeft = r >= n || (l >= 0 && x - a[l] <= a[r] - x);
                long p = takeLeft ? a[l--] : a[r++];
                if (t > 0) out.append(' ');
                out.append(p);
            }
            out.append('\n');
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
