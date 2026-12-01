import java.io.*;
import java.util.*;

public class Main {
    // Bug: copies the rising-side search to the falling side without turning the comparison
    // round. On a falling range "h[mid] < x" means x is to the LEFT, but this code moves right,
    // so most heights on the falling side are missed.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        long[] h = new long[n];
        for (int i = 0; i < n; i++) h[i] = in.nextLong();
        int lo = 0, hi = n - 2, p = n - 1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (h[mid] > h[mid + 1]) {
                p = mid;
                hi = mid - 1;
            } else {
                lo = mid + 1;
            }
        }
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            long x = in.nextLong();
            int first = search(h, 0, p, x), second = search(h, p + 1, n - 1, x);
            if (first == -1 && second == -1) out.append("-1");
            else if (first == -1) out.append(second);
            else if (second == -1) out.append(first);
            else out.append(first).append(' ').append(second);
            out.append('\n');
        }
        System.out.print(out);
    }

    static int search(long[] h, int lo, int hi, long x) {
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (h[mid] == x) return mid + 1;
            if (h[mid] < x) lo = mid + 1;
            else hi = mid - 1;
        }
        return -1;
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
