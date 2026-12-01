import java.io.*;
import java.util.*;

// Mistake: copies the plain search and stops as soon as p[mid] == b. On a run of equal prices that stop can be in
// the middle of the run, so it prints an earlier day than the last one with that price.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] p = new int[n];
        for (int i = 0; i < n; i++) p[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < q; k++) {
            int b = in.nextInt();
            int ans = -1;
            int lo = 0, hi = n - 1;
            while (lo <= hi) {
                int mid = lo + (hi - lo) / 2;
                if (p[mid] == b) { ans = mid; break; }
                if (p[mid] < b) { ans = mid; lo = mid + 1; } else hi = mid - 1;
            }
            out.append(ans + 1).append('\n');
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
