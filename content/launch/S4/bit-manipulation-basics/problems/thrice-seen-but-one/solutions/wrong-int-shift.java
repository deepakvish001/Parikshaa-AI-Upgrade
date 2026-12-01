import java.io.*;
import java.util.*;

public class Main {
    // Bug: builds the answer with 1 << b, an int shift. Java shifts an int by b % 32, so bit 40 lands on
    // bit 8, and 1 << 31 is a negative int that turns on bits 31..63 when it is widened to long.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        long ans = 0;
        for (int b = 0; b < 64; b++) {
            int cnt = 0;
            for (int i = 0; i < n; i++) cnt += (int) ((a[i] >>> b) & 1L);
            if (cnt % 3 == 1) ans |= 1 << b;
        }
        System.out.println(ans);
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
