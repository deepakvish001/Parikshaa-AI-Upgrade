import java.io.*;
import java.util.*;

public class Main {
    // Only codes from lo to hi matter, so boxes 0 .. hi are enough: hi + 1 boxes.
    static int rarestInRange(int[] a, int lo, int hi) {
        int[] cnt = new int[hi + 1];
        for (int x : a) {
            if (x <= hi) {
                cnt[x]++;  // viz: count
            }
        }
        // Walk the shelf from lo to hi. Skip empty boxes: a code with count 0 was never issued.
        int best = -1;
        for (int v = lo; v <= hi; v++) {
            if (cnt[v] > 0 && (best == -1 || cnt[v] < cnt[best])) {
                best = v;  // viz: better
            }
        }
        // Strict < keeps the smaller code on a tie, because the walk goes up.
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), lo = in.nextInt(), hi = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(rarestInRange(a, lo, hi));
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
