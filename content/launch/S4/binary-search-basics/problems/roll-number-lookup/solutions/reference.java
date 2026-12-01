import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] r = new int[n];
        for (int i = 0; i < n; i++) r[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < q; k++) {
            int x = in.nextInt();
            int lo = 0, hi = n - 1;  // the roll, if it is here, sits in seats lo..hi (0-based)
            int pos = -1;
            while (lo <= hi) {
                int mid = lo + (hi - lo) / 2;  // viz: probe
                if (r[mid] == x) {
                    pos = mid + 1;  // seats are numbered from 1
                    break;
                }
                if (r[mid] < x) lo = mid + 1;
                else hi = mid - 1;
            }
            out.append(pos).append('\n');  // viz: answer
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
