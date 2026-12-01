import java.io.*;
import java.util.*;

// Mistake: loops while mid < high instead of mid <= high. When mid meets high, that last flag is
// never looked at, so a saffron flag there stays among the white or green ones.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        int low = 0, mid = 0, high = n - 1;
        long swaps = 0;
        while (mid < high) {
            if (a[mid] == 0) {
                if (a[low] != a[mid]) { int t = a[low]; a[low] = a[mid]; a[mid] = t; swaps++; }
                low++;
                mid++;
            } else if (a[mid] == 1) {
                mid++;
            } else {
                if (a[mid] != a[high]) { int t = a[mid]; a[mid] = a[high]; a[high] = t; swaps++; }
                high--;
            }
        }
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            if (i > 0) out.append(' ');
            out.append(a[i]);
        }
        out.append('\n').append(swaps).append('\n');
        System.out.print(out);
    }
}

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
