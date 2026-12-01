import java.io.*;
import java.util.*;

public class Main {
    static Random rng = new Random();

    // Return the item that would sit at index idx (0-based) if b were sorted.
    // Random pivot, three-way split; keep only the part that holds idx. No recursion.
    static int quickselect(int[] b, int idx) {
        int lo = 0, hi = b.length - 1;
        while (true) {
            int v = b[lo + rng.nextInt(hi - lo + 1)];
            int lt = lo, i = lo, gt = hi;  // b[lo..lt-1] < v, b[lt..i-1] == v, b[gt+1..hi] > v
            while (i <= gt) {
                if (b[i] < v) {
                    int x = b[lt]; b[lt] = b[i]; b[i] = x;
                    lt++; i++;
                } else if (b[i] > v) {
                    int x = b[gt]; b[gt] = b[i]; b[i] = x;
                    gt--;
                } else {
                    i++;
                }
            }
            if (idx < lt) {
                hi = lt - 1;  // viz: left
            } else if (idx <= gt) {
                return v;  // viz: found
            } else {
                lo = gt + 1;  // viz: right
            }
        }
    }

    // The k-th largest of a[l..r] (1-based, inclusive) is the (len - k)-th item in sorted order.
    static int kthLargest(int[] a, int l, int r, int k) {
        int[] b = Arrays.copyOfRange(a, l - 1, r);
        return quickselect(b, b.length - k);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            int l = in.nextInt(), r = in.nextInt(), k = in.nextInt();
            out.append(kthLargest(a, l, r, k)).append('\n');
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
