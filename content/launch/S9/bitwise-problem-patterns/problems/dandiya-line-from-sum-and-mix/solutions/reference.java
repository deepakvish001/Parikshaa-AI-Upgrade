import java.io.*;
import java.util.*;

public class Main {
    // s[i] and x[i] are the sum and XOR of badges i and i+1 (0-indexed). Return the count.
    static long countLines(int n, int[] s, int[] x) {
        int mask = (1 << 30) - 1;
        int prefix = 0, fixedBits = 0, value = 0;
        for (int i = 0; i + 1 < n; i++) {
            if (s[i] < x[i] || (s[i] - x[i]) % 2 != 0) return 0;
            int both = (s[i] - x[i]) / 2;
            if ((both & x[i]) != 0) return 0;
            int known = mask & ~x[i];
            int want = (both ^ prefix) & known;
            if (((want ^ value) & fixedBits & known) != 0) return 0;
            fixedBits |= known;
            value |= want;  // viz: note
            prefix ^= x[i];
        }
        return 1L << (30 - Integer.bitCount(fixedBits));
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] s = new int[n - 1], x = new int[n - 1];
        for (int i = 0; i < n - 1; i++) s[i] = in.nextInt();
        for (int i = 0; i < n - 1; i++) x[i] = in.nextInt();
        System.out.println(countLines(n, s, x));
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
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
