import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        long[] h = new long[n];
        for (int i = 0; i < n; i++) h[i] = in.nextLong();
        // The top p: the first index i in 0..n-2 with h[i] > h[i + 1] (the path goes down right after i).
        // The test is false before the top and true from the top on. If it is never true, p = n - 1.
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
        long top = h[p];   // viz: top
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            long x = in.nextLong();
            if (x > top) {   // higher than the top: on no board
                out.append("-1\n");
                continue;
            }
            int first = -1, second = -1;
            // The rising side h[0..p] goes up: the plain search template.
            lo = 0;
            hi = p;
            while (lo <= hi) {
                int mid = lo + (hi - lo) / 2;
                if (h[mid] == x) {
                    first = mid + 1;   // viz: rise
                    break;
                }
                if (h[mid] < x) lo = mid + 1;
                else hi = mid - 1;
            }
            // The falling side h[p+1..n-1] goes down: the same template with the comparison turned round.
            lo = p + 1;
            hi = n - 1;
            while (lo <= hi) {
                int mid = lo + (hi - lo) / 2;
                if (h[mid] == x) {
                    second = mid + 1;   // viz: fall
                    break;
                }
                if (h[mid] > x) lo = mid + 1;
                else hi = mid - 1;
            }
            if (first == -1 && second == -1) out.append("-1");
            else if (first == -1) out.append(second);
            else if (second == -1) out.append(first);
            else out.append(first).append(' ').append(second);
            out.append('\n');   // viz: answer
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
