import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        long[] t = new long[n];
        for (int i = 0; i < n; i++) t[i] = in.nextLong();
        Arrays.sort(t);
        int m = 0;   // the taken lockers, sorted, each once, in d[0..m-1]
        long[] d = new long[n];
        for (int i = 0; i < n; i++)
            if (m == 0 || t[i] != d[m - 1]) d[m++] = t[i];
        // Below d[i] there are d[i] - 1 numbers; i of them are taken, so d[i] - 1 - i are free.
        // This grows with i. For a question k, find the first i with d[i] - 1 - i >= k:
        // exactly i taken lockers lie below the answer, so the answer is k + i.
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            long k = in.nextLong();
            int lo = 0, hi = m - 1, pos = m;   // pos = m: every taken locker is below the answer
            while (lo <= hi) {
                int mid = lo + (hi - lo) / 2;
                if (d[mid] - 1 - mid >= k) {
                    pos = mid;
                    hi = mid - 1;   // viz: yes
                } else {
                    lo = mid + 1;   // viz: no
                }
            }
            out.append(k + pos).append('\n');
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
