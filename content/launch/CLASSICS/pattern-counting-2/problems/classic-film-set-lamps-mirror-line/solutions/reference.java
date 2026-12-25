import java.io.*;
import java.util.*;

public class Main {
    static long key(int x, int y) {
        return x * 1000000007L + y;
    }

    // Position i is (xs[i], ys[i]). Return true or false.
    static boolean isMirrored(int n, int[] xs, int[] ys) {
        HashSet<Long> seen = new HashSet<>();
        int low = xs[0], high = xs[0];
        for (int i = 0; i < n; i++) {
            seen.add(key(xs[i], ys[i]));
            low = Math.min(low, xs[i]);
            high = Math.max(high, xs[i]);
        }
        for (int i = 0; i < n; i++) {
            if (!seen.contains(key(low + high - xs[i], ys[i])))  // viz: check
                return false;
        }
        return true;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] xs = new int[n];
        int[] ys = new int[n];
        for (int i = 0; i < n; i++) {
            xs[i] = in.nextInt();
            ys[i] = in.nextInt();
        }
        System.out.println(isMirrored(n, xs, ys) ? "YES" : "NO");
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
