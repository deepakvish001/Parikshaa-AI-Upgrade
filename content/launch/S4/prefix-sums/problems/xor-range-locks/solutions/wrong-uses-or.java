import java.io.*;
import java.util.*;

public class Main {
    // Bug: uses OR (|) where XOR (^) is needed. OR never turns a 1 bit back into 0, so the
    // codes before locker l cannot be cancelled: it prints the OR of lockers 1..r.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] px = new int[n + 1];
        for (int i = 1; i <= n; i++) px[i] = px[i - 1] | in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < q; k++) {
            int l = in.nextInt(), r = in.nextInt();
            out.append(px[r] | px[l - 1]).append('\n');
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
