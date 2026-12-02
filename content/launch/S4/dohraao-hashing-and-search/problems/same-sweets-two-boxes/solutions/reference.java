import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] a = new int[n], b = new int[m];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        for (int j = 0; j < m; j++) b[j] = in.nextInt();
        // 1 map for both boxes: +1 for every sweet in A, -1 for every sweet in B.
        // A code's counts match exactly when its value ends at 0.
        HashMap<Integer, Integer> diff = new HashMap<>(2 * (n + m));
        for (int i = 0; i < n; i++) {
            int x = a[i];
            diff.merge(x, 1, Integer::sum);  // viz: plus
        }
        for (int j = 0; j < m; j++) {
            int y = b[j];
            diff.merge(y, -1, Integer::sum);  // viz: minus
        }
        // The map has no useful order, so look at every code and keep the smallest one that is off.
        int worst = -1;
        for (Map.Entry<Integer, Integer> e : diff.entrySet()) {
            int v = e.getKey(), d = e.getValue();
            if (d != 0 && (worst == -1 || v < worst)) worst = v;
        }
        if (worst == -1) {
            System.out.println("YES");
        } else {
            System.out.println("NO " + worst);  // viz: found
        }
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
