import java.io.*;
import java.util.*;

public class Main {
    static long leastLoss(int n, long[] t, long[] c, long[] h) {
        Integer[] order = new Integer[n];
        long later = 0;
        for (int i = 0; i < n; i++) {
            order[i] = i;
            later += c[i];
        }
        Arrays.sort(order, (a, b) -> Long.compare(t[a] * c[b], t[b] * c[a]));
        long clock = 0, total = 0, gain = 0;
        for (int i : order) {
            clock += t[i];
            later -= c[i];
            total += c[i] * clock;
            gain = Math.max(gain, c[i] * clock + t[i] * later - h[i]);  // viz: file
        }
        return total - gain;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] t = new long[n], c = new long[n], h = new long[n];
        for (int i = 0; i < n; i++) {
            t[i] = in.nextLong();
            c[i] = in.nextLong();
            h[i] = in.nextLong();
        }
        System.out.println(leastLoss(n, t, c, h));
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
