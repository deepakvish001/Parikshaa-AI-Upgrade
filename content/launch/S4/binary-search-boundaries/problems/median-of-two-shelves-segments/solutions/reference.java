import java.io.*;
import java.util.*;

public class Main {
    // first index in v[lo..hi] with v[idx] >= x, or hi + 1 when there is none (first true)
    static int firstAtLeast(int[] v, int lo, int hi, int x) {
        int ans = hi + 1;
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

    // first index in v[lo..hi] with v[idx] > x, or hi + 1 when there is none (first true)
    static int firstAbove(int[] v, int lo, int hi, int x) {
        int ans = hi + 1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (v[mid] > x) {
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
        int n = in.nextInt(), m = in.nextInt(), q = in.nextInt();
        int[] A = new int[n];
        int[] B = new int[m];
        for (int i = 0; i < n; i++) A[i] = in.nextInt();
        for (int i = 0; i < m; i++) B[i] = in.nextInt();
        StringBuilder sb = new StringBuilder();
        for (int t = 0; t < q; t++) {
            int l1 = in.nextInt(), r1 = in.nextInt(), l2 = in.nextInt(), r2 = in.nextInt();
            int s1 = l1 - 1, s2 = l2 - 1;     // 0-based starts of the 2 stretches
            int a = r1 - l1 + 1, b = r2 - l2 + 1;
            int k = (a + b + 1) / 2;          // the lower middle is the k-th smallest
            // first true: the smallest i in [max(0, k - b), min(a, k)] with B[s2 + j - 1] <= A[s1 + i], j = k - i
            int lo = Math.max(0, k - b);
            int hi = Math.min(a, k) - 1;
            int ans = Math.min(a, k);
            while (lo <= hi) {
                int mid = lo + (hi - lo) / 2;
                int j = k - mid;
                if (B[s2 + j - 1] <= A[s1 + mid]) {   // viz: probe
                    ans = mid;
                    hi = mid - 1;
                } else {
                    lo = mid + 1;
                }
            }
            int i = ans, j = k - i;
            int med = 0;
            if (i > 0) med = A[s1 + i - 1];
            if (j > 0 && B[s2 + j - 1] > med) med = B[s2 + j - 1];
            // copies of med inside each stretch: [first >= med, first > med)
            int cnt = firstAbove(A, s1, s1 + a - 1, med) - firstAtLeast(A, s1, s1 + a - 1, med);
            cnt += firstAbove(B, s2, s2 + b - 1, med) - firstAtLeast(B, s2, s2 + b - 1, med);
            sb.append(med).append(' ').append(cnt).append('\n');   // viz: answer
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
