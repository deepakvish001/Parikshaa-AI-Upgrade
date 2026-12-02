import java.io.*;
import java.util.*;

// Mistake: the set of songs is created once, outside the loop over test cases, and never cleared.
// A later playlist then "finds" songs that were only in an earlier playlist.
public class Main {
    static HashSet<Long> kept = new HashSet<>();

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            long[] a = new long[n];
            for (int i = 0; i < n; i++) a[i] = in.nextLong();
            int cut = 0;
            for (int i = n - 1; i >= 0; i--) {
                if (kept.contains(a[i])) {
                    cut = i + 1;
                    break;
                }
                kept.add(a[i]);
            }
            out.append(cut).append('\n');
        }
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.next() / in.nextInt() / in.nextLong().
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
