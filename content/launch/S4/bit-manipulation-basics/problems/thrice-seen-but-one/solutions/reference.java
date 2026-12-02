import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] a = new long[n];   // a long already holds the 64-bit two's-complement pattern
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        long ans = 0;
        for (int b = 0; b < 64; b++) {   // bits are numbered from 0, the lowest bit
            int cnt = 0;
            for (int i = 0; i < n; i++) cnt += (int) ((a[i] >>> b) & 1L);   // slips with bit b set
            if (cnt == 0) continue;
            long rem = cnt % 3;   // every tripled amount adds 0 or 3: rem is bit b of the answer
            ans |= rem << b;   // viz: bit
        }
        // ans is already signed: bit 63 is the sign bit of a long
        System.out.println(ans);   // viz: done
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
