import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt(), k = in.nextInt();
            long[] a = new long[n];
            for (int i = 0; i < n; i++) a[i] = in.nextLong();
            // Positions with the same remainder mod k form 1 group: sort every group in place.
            // The group is a List<Long>, so Collections.sort (a merge sort) is used, never a
            // quicksort on long[] that special tests can slow down.
            for (int r = 0; r < k; r++) {
                List<Long> group = new ArrayList<>();
                for (int i = r; i < n; i += k) group.add(a[i]);
                Collections.sort(group);
                for (int i = r, j = 0; i < n; i += k, j++) a[i] = group.get(j);  // viz: group
            }
            // Now the whole line must be in order; equal loads next to each other are fine.
            boolean ok = true;
            for (int i = 0; i + 1 < n; i++) {
                if (a[i] > a[i + 1]) {
                    ok = false;  // viz: bad
                    break;
                }
            }
            out.append(ok ? "YES\n" : "NO\n");  // viz: verdict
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
