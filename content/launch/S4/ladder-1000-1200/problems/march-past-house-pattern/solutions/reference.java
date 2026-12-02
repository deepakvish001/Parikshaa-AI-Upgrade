import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        String s = in.next();
        String pat = "AJP";
        int best = k;
        // The endless line can sit 3 ways under the row: child i (0-based) faces pat[(i + o) % 3].
        for (int o = 0; o < 3; o++) {
            int cnt = 0;  // viz: phase
            for (int i = 0; i < n; i++) {
                if (s.charAt(i) != pat.charAt((i + o) % 3)) cnt++;                   // child i comes into the group
                if (i >= k && s.charAt(i - k) != pat.charAt((i - k + o) % 3)) cnt--;  // child i - k leaves the group
                if (i >= k - 1) {
                    // cnt = changes for children i - k + 1 .. i
                    if (cnt < best) {  // viz: full
                        best = cnt;  // viz: better
                    }
                }
            }
        }
        System.out.println(best);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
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
