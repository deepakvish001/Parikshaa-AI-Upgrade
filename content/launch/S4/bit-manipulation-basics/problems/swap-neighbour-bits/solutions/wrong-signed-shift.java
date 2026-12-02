import java.io.*;
import java.util.*;

// Mistake: moves the odd bits down with the signed >> instead of >>>. When bit 31 is set, the
// int is negative, and >> copies bit 31 back in, so bit 31 of the answer is always 1.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int t = 0; t < q; t++) {
            int x = (int) in.nextLong();
            int y = ((x & 0xAAAAAAAA) >> 1) | ((x & 0x55555555) << 1);
            out.append(y & 0xFFFFFFFFL).append('\n');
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
