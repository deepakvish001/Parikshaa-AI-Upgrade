import java.io.*;
import java.util.*;

public class Main {
    static Random rng = new Random();

    // Three-way split of a[lo..hi] around the value v (Dutch national flag pass).
    // Afterwards a[lo..lt-1] < v, a[lt..gt] == v, a[gt+1..hi] > v. Returns {lt, gt}.
    static int[] partition3(int[] a, int lo, int hi, int v) {
        int lt = lo, i = lo, gt = hi;
        while (i <= gt) {
            if (a[i] < v) {
                int x = a[lt]; a[lt] = a[i]; a[i] = x;
                lt++; i++;
            } else if (a[i] > v) {
                int x = a[gt]; a[gt] = a[i]; a[i] = x;  // the item from gt is new: i stays
                gt--;
            } else {
                i++;
            }
        }
        return new int[] {lt, gt};
    }

    // Sort a[lo..hi]: random pivot, three-way split. Recurse into the smaller outer block and
    // loop on the bigger one, so the stack is at most about log2 n frames deep.
    static void quickSort3(int[] a, int lo, int hi) {
        while (true) {
            if (lo >= hi) {
                return;  // viz: base
            }
            int v = a[lo + rng.nextInt(hi - lo + 1)];
            int[] p = partition3(a, lo, hi, v);  // viz: split
            int lt = p[0], gt = p[1];
            if (lt - lo < hi - gt) {
                quickSort3(a, lo, lt - 1);
                lo = gt + 1;
            } else {
                quickSort3(a, gt + 1, hi);
                hi = lt - 1;
            }
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        quickSort3(a, 0, n - 1);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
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
