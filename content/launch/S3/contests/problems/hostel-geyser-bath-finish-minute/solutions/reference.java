import java.io.*;
import java.util.*;

public class Main {
    // Hot water for w minutes, none for r minutes, repeating from minute 0. Return when the bath ends, or -1.
    static long finishMinute(long w, long r, long t, long d) {
        if (d > w) return -1;
        long passed = t % (w + r);  // viz: place
        if (passed + d <= w) return t + d;
        return t - passed + w + r + d;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            long w = in.nextLong(), r = in.nextLong(), t = in.nextLong(), d = in.nextLong();
            out.append(finishMinute(w, r, t, d)).append('\n');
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
