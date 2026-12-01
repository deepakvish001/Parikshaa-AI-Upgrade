import java.io.*;
import java.util.*;

// Mistake: both searches are right, but the program prints the 0-based indexes. The sheet numbers its lines from 1,
// so every found answer is 1 too small.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < q; k++) {
            int x = in.nextInt();
            int first = n;
            int lo = 0, hi = n - 1;
            while (lo <= hi) {
                int mid = lo + (hi - lo) / 2;
                if (a[mid] >= x) { first = mid; hi = mid - 1; } else lo = mid + 1;
            }
            if (first == n || a[first] != x) { out.append("-1 -1\n"); continue; }
            int last = -1;
            lo = 0;
            hi = n - 1;
            while (lo <= hi) {
                int mid = lo + (hi - lo) / 2;
                if (a[mid] <= x) { last = mid; lo = mid + 1; } else hi = mid - 1;
            }
            out.append(first).append(' ').append(last).append('\n');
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
