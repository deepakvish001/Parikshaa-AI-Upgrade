import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int q = in.nextInt();
        char[] s = in.next().toCharArray();
        char[] t = in.next().toCharArray();
        StringBuilder ans = new StringBuilder(q);
        for (char c : t) {
            // Rack labels are sorted, so "s[i] comes after c" is false, ..., false, true, ..., true.
            // Find the first index where it is true in the closed range [lo, hi];
            // idx = -1 means "no label comes after c".
            int lo = 0, hi = n - 1;
            int idx = -1;
            while (lo <= hi) {
                int mid = lo + (hi - lo) / 2;
                if (s[mid] > c) {
                    idx = mid;
                    hi = mid - 1;  // viz: left
                } else {
                    lo = mid + 1;  // viz: right
                }
            }
            // No label after c: wrap round to the first rack.
            char got = idx != -1 ? s[idx] : s[0];  // viz: answer
            ans.append(got);
        }
        System.out.println(ans);
    }
}

// Reads tokens fast. You only call in.next() / in.nextInt() / in.nextLong().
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
