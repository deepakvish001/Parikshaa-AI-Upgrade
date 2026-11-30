import java.io.*;
import java.util.*;

public class Main {
    static final int MAXV = 100000;
    static int[] cnt = new int[MAXV + 1];  // made once, starts full of zeros

    static int modeOf(int[] a) {
        for (int x : a) cnt[x]++;
        // Walk this day's codes, not all 100001 boxes. Strict > keeps the smaller code on a tie.
        int best = a[0];
        int bestCount = cnt[a[0]];
        for (int i = 0; i < a.length; i++) {
            int x = a[i];
            if (cnt[x] > bestCount || (cnt[x] == bestCount && x < best)) {
                best = x;
                bestCount = cnt[x];  // viz: better
            }
        }
        // Clear only the boxes this day used, so the next day starts from zeros.
        for (int x : a) {
            cnt[x] = 0;  // viz: reset
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            int[] a = new int[n];
            for (int i = 0; i < n; i++) a[i] = in.nextInt();
            out.append(modeOf(a)).append('\n');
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
