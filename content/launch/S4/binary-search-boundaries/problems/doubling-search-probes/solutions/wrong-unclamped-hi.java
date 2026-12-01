import java.io.*;
import java.util.*;

// Mistake: the gap is searched up to line p even when p is past the end of the register (hi = p, not min(p, n)).
// For a number above the last card the search moves right into lines that do not exist, and Java throws
// ArrayIndexOutOfBoundsException.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < q; k++) {
            int x = in.nextInt();
            int looks = 0;
            int p = 1;
            while (p <= n) {
                looks++;
                if (a[p - 1] >= x) break;
                p *= 2;
            }
            int lo = p / 2 + 1, hi = p;
            int pos = -1;
            while (lo <= hi) {
                int mid = lo + (hi - lo) / 2;
                looks++;
                if (a[mid - 1] == x) { pos = mid; break; }
                if (a[mid - 1] < x) lo = mid + 1;
                else hi = mid - 1;
            }
            out.append(pos).append(' ').append(looks).append('\n');
        }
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
}
