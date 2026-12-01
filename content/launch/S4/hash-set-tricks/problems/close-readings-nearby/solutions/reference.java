import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        long t = in.nextLong();
        long[] a = new long[n + 1];   // a[1..n]; a[0] is not a reading
        for (int i = 1; i <= n; i++) a[i] = in.nextLong();
        long w = t + 1;               // bucket width: 2 readings in 1 bucket differ by at most t
        HashMap<Long, Integer> last = new HashMap<>(4 * n + 4);   // bucket id -> latest index in it
        String ans = "-1";
        for (int j = 1; j <= n; j++) {
            long b = Math.floorDiv(a[j], w);   // rounds down, also for negative readings
            int best = 0;
            for (long nb = b - 1; nb <= b + 1; nb++) {
                Integer got = last.get(nb);
                if (got == null) continue;
                int i = got;
                if (j - i <= k && Math.abs(a[i] - a[j]) <= t && i > best) best = i;
            }
            if (best > 0) {
                ans = best + " " + j;   // viz: found
                break;
            }
            last.put(b, j);   // viz: keep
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
