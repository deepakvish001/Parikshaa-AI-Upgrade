import java.io.*;
import java.util.*;

public class Main {
    // For every day d, the first later day j with a[j] > a[d] + c; the answer is j - d, or -1.
    static int[] daysToDanger(int[] a, int c) {
        int n = a.length;
        int[] ans = new int[n];
        // st is a stack of days in an int array (no Integer boxes). Going from the right, after day d
        // is pushed, st holds the chain d, (next strictly higher day after d), ..., so the levels
        // strictly fall from st[0] to the top.
        int[] st = new int[n];
        int top = 0;
        for (int d = n - 1; d >= 0; d--) {
            long limit = (long) a[d] + c;
            // st is the chain of day d + 1: binary search for the chain day closest to the top
            // whose level is above limit ("level > limit" holds for st[0..p]).
            int lo = 0, hi = top - 1, best = -1;
            while (lo <= hi) {
                int mid = (lo + hi) / 2;
                if (a[st[mid]] > limit) {
                    best = mid;  // a candidate; look nearer the top for a closer one
                    lo = mid + 1;
                } else {
                    hi = mid - 1;
                }
            }
            int wait = best >= 0 ? st[best] - d : -1;  // viz: ask
            ans[d] = wait;
            // Day d hides every later day that is not higher than it.
            while (top > 0 && a[st[top - 1]] <= a[d]) top--;
            st[top++] = d;  // viz: push
        }
        return ans;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int c = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        int[] ans = daysToDanger(a, c);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            if (i > 0) out.append(' ');
            out.append(ans[i]);
        }
        System.out.println(out);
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
