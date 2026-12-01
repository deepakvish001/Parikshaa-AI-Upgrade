import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] a = new int[n], b = new int[m];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        for (int j = 0; j < m; j++) b[j] = in.nextInt();
        // i walks sheet A, j walks sheet B. Both sheets are sorted, so the smaller of a[i] and b[j]
        // cannot appear on the other sheet any more: that pointer moves on.
        int i = 0, j = 0;
        int[] common = new int[Math.min(n, m)];
        int k = 0;
        while (i < n && j < m) {
            if (a[i] < b[j]) {
                i++;  // viz: skip-a
            } else if (a[i] > b[j]) {
                j++;  // viz: skip-b
            } else {
                common[k++] = a[i];  // viz: match
                i++;
                j++;
            }
        }
        StringBuilder out = new StringBuilder();
        out.append(k);
        for (int t = 0; t < k; t++) out.append(' ').append(common[t]);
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
