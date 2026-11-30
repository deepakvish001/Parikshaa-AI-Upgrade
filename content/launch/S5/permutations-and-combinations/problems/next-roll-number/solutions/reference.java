import java.io.*;
import java.util.*;

public class Main {
    // Java has no next_permutation, so we write it: pivot, swap, reverse.
    static boolean nextOrder(int[] a) {
        int n = a.length;
        // 1. Pivot: walk from the right while the values do not go up. The tail after i is non-increasing.
        int i = n - 2;
        while (i >= 0 && a[i] >= a[i + 1]) {
            i--;  // viz: scan
        }
        if (i >= 0) {
            // 2. Swap the pivot with the rightmost value that is bigger than it
            //    (in a non-increasing tail that is the smallest bigger value).
            int j = n - 1;
            while (a[j] <= a[i]) j--;
            int tmp = a[i]; a[i] = a[j]; a[j] = tmp;  // viz: swap
        }
        // 3. Reverse the tail after i, so it becomes as small as possible (increasing).
        //    With no pivot (i = -1) this reverses the whole array: the smallest order, the wrap.
        int lo = i + 1, hi = n - 1;
        while (lo < hi) {
            int tmp = a[lo]; a[lo] = a[hi]; a[hi] = tmp;  // viz: rev
            lo++;
            hi--;
        }
        boolean found = i >= 0;  // viz: done
        return found;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            int[] a = new int[n];
            for (int i = 0; i < n; i++) a[i] = in.nextInt();
            boolean found = nextOrder(a);
            out.append(found ? "next" : "wrapped");
            for (int x : a) out.append(' ').append(x);
            out.append('\n');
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
