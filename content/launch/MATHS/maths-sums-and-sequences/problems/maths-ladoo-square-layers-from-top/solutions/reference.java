import java.io.*;
import java.util.*;

public class Main {
    static long squares(long x) {
        return x * (x + 1) * (2 * x + 1) / 6;
    }

    // Return {layers, left}: complete layers from side a, and ladoos left.
    static long[] ladooLayers(long total, long a) {
        long before = squares(a - 1);
        long low = 0, high = 200000;
        while (low < high) {
            long mid = (low + high + 1) / 2;
            if (squares(a - 1 + mid) - before <= total) low = mid;
            else high = mid - 1;
        }
        long left = total - (squares(a - 1 + low) - before);  // viz: fit
        return new long[] {low, left};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long total = in.nextLong();
            long a = in.nextLong();
            long[] answer = ladooLayers(total, a);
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
