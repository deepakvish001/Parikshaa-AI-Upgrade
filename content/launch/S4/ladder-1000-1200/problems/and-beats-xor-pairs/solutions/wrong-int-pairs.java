import java.io.*;
import java.util.*;

// Mistake: groups by the highest bit correctly, but computes c * (c - 1) / 2 in int.
// With c = 2 * 10^5 codes in one group, c * (c - 1) is about 4 * 10^10 and wraps around.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            int[] cnt = new int[33];
            for (int i = 0; i < n; i++) cnt[32 - Integer.numberOfLeadingZeros(in.nextInt())]++;
            long ans = 0;
            for (int c : cnt) ans += c * (c - 1) / 2;
            out.append(ans).append('\n');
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
