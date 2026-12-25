import java.io.*;
import java.util.*;

public class Main {
    // Returns {row, seat} of the student with token k.
    static long[] findSeat(long a, long b, long k) {
        long full = (k - 1) / (a + b);  // viz: pair
        long rest = (k - 1) % (a + b);
        if (rest < a) return new long[] {2 * full + 1, rest + 1};  // viz: seat
        return new long[] {2 * full + 2, b - (rest - a)};  // viz: back
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long a = in.nextLong(), b = in.nextLong(), k = in.nextLong();
            long[] answer = findSeat(a, b, k);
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
