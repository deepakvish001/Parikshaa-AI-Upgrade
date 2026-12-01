import java.io.*;
import java.util.*;

public class Main {
    static Random rng = new Random();

    // Sort a[lo..hi]: random pivot, three-way split (< v, == v, > v).
    // Recurse into the smaller side and loop on the bigger one, so the depth stays about log2 n.
    static void quickSort3(int[] a, int lo, int hi) {
        while (lo < hi) {
            int v = a[lo + rng.nextInt(hi - lo + 1)];
            int lt = lo, i = lo, gt = hi;  // a[lo..lt-1] < v, a[lt..i-1] == v, a[gt+1..hi] > v
            while (i <= gt) {
                if (a[i] < v) {
                    int x = a[lt]; a[lt] = a[i]; a[i] = x;
                    lt++; i++;
                } else if (a[i] > v) {
                    int x = a[gt]; a[gt] = a[i]; a[i] = x;
                    gt--;
                } else {
                    i++;
                }
            }
            if (lt - lo < hi - gt) {
                quickSort3(a, lo, lt - 1);
                lo = gt + 1;
            } else {
                quickSort3(a, gt + 1, hi);
                hi = lt - 1;
            }
        }
    }

    // Return the shop rule's line for the weights a, or null if it is not a wave.
    // When the rule's line is not a wave, no line is (proved in the editorial).
    static int[] waveOrder(int[] a) {
        int n = a.length;
        int[] s = a.clone();
        quickSort3(s, 0, n - 1);
        int m = (n + 1) / 2;  // the light half s[0..m-1] goes to the even places
        int[] b = new int[n];
        for (int i = 0; i < n; i++) {
            if (i % 2 == 0) {
                b[i] = s[m - 1 - i / 2];  // viz: valley
            } else {
                b[i] = s[n - 1 - i / 2];  // viz: peak
            }
        }
        for (int i = 0; i + 1 < n; i++) {
            boolean ok = (i % 2 == 0) ? b[i] < b[i + 1] : b[i] > b[i + 1];
            if (!ok) {
                return null;  // viz: bad
            }
        }
        return b;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            int[] a = new int[n];
            for (int i = 0; i < n; i++) a[i] = in.nextInt();
            int[] b = waveOrder(a);
            if (b == null) {
                out.append("-1\n");
                continue;
            }
            for (int i = 0; i < n; i++) {
                if (i > 0) out.append(' ');
                out.append(b[i]);
            }
            out.append('\n');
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
