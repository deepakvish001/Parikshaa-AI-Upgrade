import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        // e is the difference of the difference. A round l..r adds 1, 2, ..., length to seats l..r:
        // +1 at l starts the growth, -(length + 1) at r + 1 stops it and takes the sweets back,
        // +length at r + 2 undoes the extra step down. Seats n + 1 and n + 2 only hold clean-up.
        long[] e = new long[n + 3];
        for (int k = 0; k < m; k++) {
            int l = in.nextInt(), r = in.nextInt();
            long length = r - l + 1;
            e[l] += 1;
            e[r + 1] -= length + 1;
            e[r + 2] += length;   // viz: op
        }
        // slope[j] = e[1] + ... + e[j]: how much seat j gets more than seat j - 1
        // a[j] = slope[1] + ... + slope[j]: the laddoos of seat j
        long[] slope = new long[n + 1], a = new long[n + 1];
        for (int j = 1; j <= n; j++) {
            slope[j] = slope[j - 1] + e[j];
            a[j] = a[j - 1] + slope[j];   // viz: seat
        }
        StringBuilder out = new StringBuilder();
        for (int j = 1; j <= n; j++) {
            out.append(a[j]).append(j < n ? ' ' : '\n');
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
