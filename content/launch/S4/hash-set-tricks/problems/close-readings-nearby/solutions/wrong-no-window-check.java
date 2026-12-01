import java.io.*;
import java.util.*;

// Bug: it keeps every reading in the buckets forever and never checks j - i <= k.
// So it reports 2 close readings even when they are more than k apart.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        long t = in.nextLong();
        long[] a = new long[n + 1];
        for (int i = 1; i <= n; i++) a[i] = in.nextLong();
        long w = t + 1;
        HashMap<Long, Integer> last = new HashMap<>();
        for (int j = 1; j <= n; j++) {
            long b = Math.floorDiv(a[j], w);
            int best = 0;
            for (long nb = b - 1; nb <= b + 1; nb++) {
                Integer got = last.get(nb);
                if (got == null) continue;
                int i = got;
                if (Math.abs(a[i] - a[j]) <= t && i > best) best = i;
            }
            if (best > 0) {
                System.out.println(best + " " + j);
                return;
            }
            last.put(b, j);
        }
        System.out.println(-1);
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
