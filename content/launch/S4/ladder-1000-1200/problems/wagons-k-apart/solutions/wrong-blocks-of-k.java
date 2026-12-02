import java.io.*;
import java.util.*;

// Mistake: groups the positions by i / k (blocks of k wagons side by side) instead of i % k
// (every k-th wagon), so it sorts the wrong groups.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt(), k = in.nextInt();
            long[] a = new long[n];
            for (int i = 0; i < n; i++) a[i] = in.nextLong();
            for (int s = 0; s < n; s += k) {
                List<Long> group = new ArrayList<>();
                for (int i = s; i < Math.min(n, s + k); i++) group.add(a[i]);
                Collections.sort(group);
                for (int i = s, j = 0; i < Math.min(n, s + k); i++, j++) a[i] = group.get(j);
            }
            boolean ok = true;
            for (int i = 0; i + 1 < n; i++) if (a[i] > a[i + 1]) { ok = false; break; }
            out.append(ok ? "YES\n" : "NO\n");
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

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
