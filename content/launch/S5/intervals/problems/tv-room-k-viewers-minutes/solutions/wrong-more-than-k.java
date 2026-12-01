import java.io.*;
import java.util.*;

// Wrong: counts a minute as crowded only when MORE than k students watch (active > k),
// but "at least k" includes exactly k.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt(), k = in.nextInt();
            long[] ev = new long[2 * n];
            for (int i = 0; i < n; i++) {
                ev[2 * i] = (long) in.nextInt() * 2 + 1;
                ev[2 * i + 1] = (long) in.nextInt() * 2;
            }
            Arrays.sort(ev);
            int active = 0, peak = 0;
            long prev = 0, crowded = 0;
            for (long e : ev) {
                long x = e / 2;
                if (active > k) crowded += x - prev;
                prev = x;
                active += (e % 2 == 1) ? 1 : -1;
                peak = Math.max(peak, active);
            }
            out.append(peak).append(' ').append(crowded).append('\n');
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
