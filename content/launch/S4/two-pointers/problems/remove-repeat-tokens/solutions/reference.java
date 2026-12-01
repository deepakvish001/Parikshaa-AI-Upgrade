import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        // slow is the index of the last number kept; a[0..slow] is the clean list so far.
        // fast reads every number once. a[0] is always kept, so slow starts at 0.
        int slow = 0;
        for (int fast = 1; fast < n; fast++) {
            if (a[fast] != a[slow]) {  // viz: check
                // A new number: it goes right after the last kept one.
                slow++;
                a[slow] = a[fast];  // viz: keep
            }
        }
        int k = slow + 1;
        StringBuilder out = new StringBuilder();
        out.append(k).append('\n');
        for (int i = 0; i < k; i++) {
            if (i > 0) out.append(' ');
            out.append(a[i]);
        }
        out.append('\n');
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
