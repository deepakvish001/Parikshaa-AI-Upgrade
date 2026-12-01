import java.io.*;
import java.util.*;

public class Main {
    // Bug: clears the k low bits with the mask ~((1 << k) - 1), where 1 << k is an int shift. Java shifts
    // an int by k % 32, so for k >= 32 the mask keeps bits that should be cleared.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            long l = in.nextLong(), r = in.nextLong();
            int k = 64 - Long.numberOfLeadingZeros(l ^ r);   // bits from the first difference down
            long ans = l & ~((1 << k) - 1);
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
