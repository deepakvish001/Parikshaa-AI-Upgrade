import java.io.*;
import java.util.*;

public class Main {
    static int below(int[] b, int v) {
        int lo = 0, hi = b.length;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (b[mid] < v) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }

    // Return {p, q} in lowest terms, or {-1, 0} if no pair has total at least T.
    static long[] aheadChance(int T, int[] a, int[] b) {
        Arrays.sort(b);
        long seen = 0, ahead = 0;
        for (int x : a) {
            int low = below(b, T - x);
            seen += b.length - low;
            ahead += Math.max(0, below(b, x) - low);  // viz: one
        }
        if (seen == 0) return new long[] {-1, 0};
        long g = ahead, h = seen;
        while (h != 0) {
            long r = g % h;
            g = h;
            h = r;
        }
        return new long[] {ahead / g, seen / g};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        int T = in.nextInt();
        int[] a = new int[n];
        int[] b = new int[m];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        for (int i = 0; i < m; i++) b[i] = in.nextInt();
        long[] answer = aheadChance(T, a, b);
        if (answer[0] < 0) System.out.println(-1);
        else System.out.println(answer[0] + " " + answer[1]);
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
