import java.io.*;
import java.util.*;

public class Main {
    // How many values in the sorted array arr are <= x.
    static int countAtMost(int[] arr, int x) {
        int lo = 0, hi = arr.length;
        while (lo < hi) {
            int mid = (lo + hi) >>> 1;
            if (arr[mid] <= x) lo = mid + 1; else hi = mid;
        }
        return lo;
    }

    // A stall [l, r) is open at moment p exactly when l <= p < r.
    // open(p) = #(l <= p) - #(r <= p): every stall that has closed by p also opened by p.
    static int[] stallsOpen(int[] ls, int[] rs, int[] moments) {
        int[] starts = ls.clone(), ends = rs.clone();
        Arrays.sort(starts);
        Arrays.sort(ends);
        int[] res = new int[moments.length];
        for (int k = 0; k < moments.length; k++) {
            int p = moments[k];
            int opened = countAtMost(starts, p);
            int closed = countAtMost(ends, p);
            res[k] = opened - closed;  // viz: ask
        }
        return res;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] ls = new int[n], rs = new int[n], moments = new int[q];
        for (int k = 0; k < n; k++) {
            ls[k] = in.nextInt();
            rs[k] = in.nextInt();
        }
        for (int k = 0; k < q; k++) moments[k] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int x : stallsOpen(ls, rs, moments)) out.append(x).append('\n');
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
