import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] c = new long[n];
        for (int i = 0; i < n; i++) c[i] = in.nextLong();
        Arrays.sort(c);   // ascending: we walk it from the end, the biggest count first
        long allowed = c[n - 1];   // the most this kind may keep: below the last kept count
        long removed = 0;
        for (int i = n - 1; i >= 0; i--) {
            long keep = Math.min(c[i], allowed);
            removed += c[i] - keep;   // viz: keep
            allowed = Math.max(0, keep - 1);
        }
        System.out.println(removed);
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
