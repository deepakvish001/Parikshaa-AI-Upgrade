import java.io.*;
import java.util.*;

public class Main {
    static long widestCommon(long[] a, long[] b) {
        long[] basis = new long[60], partOf = new long[60], shared = new long[60];
        for (int side = 0; side < 2; side++) {
            for (long value : side == 0 ? a : b) {
                long v = value, part = side == 0 ? value : 0;
                while (v != 0) {  // viz: reduce
                    int top = 63 - Long.numberOfLeadingZeros(v);
                    if (basis[top] == 0) {
                        basis[top] = v;
                        partOf[top] = part;
                        break;
                    }
                    v ^= basis[top];
                    part ^= partOf[top];
                }
                if (v != 0) continue;
                while (part != 0) {
                    int top = 63 - Long.numberOfLeadingZeros(part);
                    if (shared[top] == 0) {
                        shared[top] = part;  // viz: share
                        break;
                    }
                    part ^= shared[top];
                }
            }
        }
        long best = 0;
        for (int top = 59; top >= 0; top--)
            if ((best ^ shared[top]) > best) best ^= shared[top];
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder sb = new StringBuilder();
        while (t-- > 0) {
            int x = in.nextInt(), y = in.nextInt();
            long[] a = new long[x], b = new long[y];
            for (int i = 0; i < x; i++) a[i] = in.nextLong();
            for (int i = 0; i < y; i++) b[i] = in.nextLong();
            sb.append(widestCommon(a, b)).append('\n');
        }
        System.out.print(sb);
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
