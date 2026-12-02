import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        // Find the first bad place: the first i with a[i] >= a[i + 1] (0-based).
        int bad = -1;
        for (int i = 0; i + 1 < n; i++) {
            boolean ok = a[i] < a[i + 1];   // viz: pair
            if (!ok) {
                bad = i;
                break;
            }
        }
        if (bad == -1) {
            // Already strictly increasing: removing reading 1 keeps it so, and 1 is the smallest.
            System.out.println("YES 1");
            return;
        }
        // Any removal other than position bad or bad + 1 leaves that bad pair in the line.
        // Try the earlier one first, so the first one that works is the smallest.
        int ans = 0;
        for (int j : new int[] {bad, bad + 1}) {
            boolean fine = true;
            long last = -1;   // the last kept value; every reading is at least 1
            for (int k = 0; k < n; k++) {
                if (k == j) continue;
                if (a[k] <= last) {
                    fine = false;
                    break;
                }
                last = a[k];
            }
            int pos = j + 1;   // viz: try
            if (fine) {
                ans = pos;
                break;
            }
        }
        System.out.println(ans != 0 ? "YES " + ans : "NO");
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
