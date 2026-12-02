import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        long[] a = new long[n], b = new long[m];
        long sa = 0, sb = 0;
        for (int i = 0; i < n; i++) { a[i] = in.nextLong(); sa += a[i]; }
        for (int j = 0; j < m; j++) { b[j] = in.nextLong(); sb += b[j]; }
        long diff = sa - sb;
        String ans = "-1";
        if (diff % 2 == 0) {
            long d = diff / 2;   // swapping a[i] and b[j] works exactly when a[i] - b[j] = d
            HashMap<Long, Integer> first = new HashMap<>(2 * m + 1);   // balance in B -> its first position (1-based)
            for (int j = 0; j < m; j++) {
                if (!first.containsKey(b[j])) {
                    first.put(b[j], j + 1);   // viz: index
                }
            }
            for (int i = 0; i < n; i++) {
                long need = a[i] - d;   // viz: check
                Integer j = first.get(need);
                if (j != null) {
                    ans = (i + 1) + " " + j;   // viz: found
                    break;
                }
            }
        }
        System.out.println(ans);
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
