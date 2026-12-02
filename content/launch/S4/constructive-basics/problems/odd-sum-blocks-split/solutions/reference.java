import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt(), k = in.nextInt();
            // odd[j] = the page number (1-based) of the j-th odd entry
            int[] odd = new int[n];
            int cnt = 0;
            for (int i = 0; i < n; i++) {
                long x = in.nextLong();
                if (x % 2 != 0) {   // -3 % 2 is -1 in Java, so test "not 0", never "== 1"
                    odd[cnt++] = i + 1;   // viz: odd
                }
            }
            if (cnt >= k && (cnt - k) % 2 == 0) {
                // booklets 1..k-1 end at the first k-1 odd entries; the last booklet ends at page n
                out.append("YES\n");   // viz: yes
                for (int j = 0; j < k - 1; j++) out.append(odd[j]).append(' ');
                out.append(n).append('\n');
            } else {
                out.append("NO\n");   // viz: no
            }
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
