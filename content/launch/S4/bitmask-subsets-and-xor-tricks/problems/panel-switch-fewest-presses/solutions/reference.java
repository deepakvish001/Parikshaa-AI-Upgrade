import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), q = in.nextInt();
        int[] s = new int[n];
        for (int j = 0; j < n; j++) s[j] = in.nextInt();
        int N = 1 << n;
        int[] xr = new int[N], pc = new int[N];   // lights flipped by mask, switches in mask
        int[] best = new int[1 << m];   // fewest switches for each pattern, -1 if none
        Arrays.fill(best, -1);
        best[0] = 0;   // pressing nothing gives the all-off pattern
        for (int mask = 1; mask < N; mask++) {
            int low = mask & -mask;
            int prev = mask ^ low;
            xr[mask] = xr[prev] ^ s[Integer.numberOfTrailingZeros(low)];   // viz: subset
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
