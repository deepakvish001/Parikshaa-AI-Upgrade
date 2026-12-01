import java.io.*;
import java.util.*;

public class Main {
    // first index in v[0..len-1] with v[idx] >= x, or len: this is the number of values < x
    static int firstAtLeast(int[] v, int len, int x) {
        int lo = 0, hi = len - 1, ans = len;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (v[mid] >= x) {
                ans = mid;
                hi = mid - 1;
            } else {
                lo = mid + 1;
            }
        }
        return ans;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n1 = in.nextInt(), n2 = in.nextInt(), n3 = in.nextInt(), q = in.nextInt();
        int[] L1 = new int[n1], L2 = new int[n2], L3 = new int[n3];
        for (int i = 0; i < n1; i++) L1[i] = in.nextInt();
        for (int i = 0; i < n2; i++) L2[i] = in.nextInt();
        for (int i = 0; i < n3; i++) L3[i] = in.nextInt();
        StringBuilder sb = new StringBuilder();
        for (int t = 0; t < q; t++) {
            int p1 = in.nextInt(), p2 = in.nextInt(), p3 = in.nextInt(), k = in.nextInt();
            // search the time v from 1 to 10^9: the first v with "count of picked times" >= k
            int lo = 1, hi = 1000000000, ans = 1000000000;
            while (lo <= hi) {
                int mid = lo + (hi - lo) / 2;
                // BUG: firstAtLeast counts the times < mid, but the test needs the times <= mid
                int have = firstAtLeast(L1, p1, mid) + firstAtLeast(L2, p2, mid) + firstAtLeast(L3, p3, mid);
                if (have >= k) {
                    ans = mid;
                    hi = mid - 1;
                } else {
                    lo = mid + 1;
                }
            }
            sb.append(ans).append('\n');
        }
        System.out.print(sb);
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
