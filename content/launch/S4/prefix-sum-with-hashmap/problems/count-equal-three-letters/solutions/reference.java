import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        String s = in.next();
        long W = 2L * n + 1;   // both differences lie in -n..n, so (d1, d2) -> d1 * W + d2 is one-to-one
        HashMap<Long, Integer> seen = new HashMap<>();   // packed (ca - cb, cb - cc) of a prefix -> how many prefixes had it
        seen.put(0L, 1);
        long ca = 0, cb = 0, cc = 0;
        long ans = 0;   // up to about n^2 / 6: needs 64 bits
        for (int i = 0; i < n; i++) {
            char ch = s.charAt(i);
            if (ch == 'a') ca++;
            else if (ch == 'b') cb++;
            else cc++;
            long key = (ca - cb) * W + (cb - cc);
            int before = seen.getOrDefault(key, 0);
            if (before > 0) {
                ans += before;   // viz: found
            }
            seen.put(key, before + 1);   // viz: store
        }
        System.out.println(ans);
    }
}

// Reads tokens fast. You only call in.nextInt() / in.next().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }
}
