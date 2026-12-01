import java.io.*;
import java.util.*;

// Wrong: sizes the answer table by the number of switches, 2^n, instead of by the number of
// lights, 2^m. When m > n a pattern or a target can be 2^n or more, and best[x] is out of bounds.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), q = in.nextInt();
        int[] s = new int[n];
        for (int j = 0; j < n; j++) s[j] = in.nextInt();
        int N = 1 << n;
        int[] xr = new int[N], pc = new int[N];
        int[] best = new int[N];
        Arrays.fill(best, -1);
        best[0] = 0;
        for (int mask = 1; mask < N; mask++) {
            int low = mask & -mask;
            int prev = mask ^ low;
            xr[mask] = xr[prev] ^ s[Integer.numberOfTrailingZeros(low)];
            pc[mask] = pc[prev] + 1;
            int x = xr[mask];
            if (best[x] < 0 || pc[mask] < best[x]) best[x] = pc[mask];
        }
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            int t = in.nextInt();
            out.append(best[t]).append('\n');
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
