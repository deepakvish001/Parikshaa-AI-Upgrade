import java.io.*;
import java.util.*;

public class Main {
    // Return {k, mark}: the first strike k >= 1 after which the hand is within w marks of 0.
    static long[] nearTop(long m, long v, long w) {
        long far = m, near = v, before = 0, now = 1;
        while (near > w) {
            long q = far / near;
            long rest = far - q * near;  // viz: step
            far = near;
            near = rest;
            long next = before - q * now;
            before = now;
            now = next;
        }
        return new long[] {Math.abs(now), now > 0 ? near : (m - near) % m};  // viz: found
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int T = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (T-- > 0) {
            long m = in.nextLong();
            long v = in.nextLong();
            long w = in.nextLong();
            long[] answer = nearTop(m, v, w);
            out.append(answer[0]).append(' ').append(answer[1]).append('\n');
        }
        System.out.print(out);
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
