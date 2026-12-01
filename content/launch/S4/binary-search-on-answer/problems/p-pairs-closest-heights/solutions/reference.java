import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), p = in.nextInt();
        int[] h = new int[n];
        for (int i = 0; i < n; i++) h[i] = in.nextInt();
        Arrays.sort(h);
        int lo = 0, hi = h[n - 1] - h[0], ans = h[n - 1] - h[0];   // with x = the whole spread, any p pairs are allowed
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            // check: greedy from the lowest altitude, pair neighbours whose gap is at most mid
            int cnt = 0;
            int i = 0;
            while (i + 1 < n && cnt < p) {
                if (h[i + 1] - h[i] <= mid) {
                    cnt++;
                    i += 2;
                } else {
                    i++;
                }
            }
            if (cnt >= p) {   // viz: check
                ans = mid;
                hi = mid - 1;
            } else {
                lo = mid + 1;
            }
        }
        System.out.println(ans);   // viz: answer
    }
}

// Reads tokens fast. You only call in.next() / in.nextInt().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }
}
