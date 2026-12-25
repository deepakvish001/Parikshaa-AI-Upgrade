import java.io.*;
import java.util.*;

public class Main {
    // a[i] students stand at counter i, at most c[i] fit. Return the smallest sum of turn numbers or -1.
    static long totalTurns(int n, long k, long[] a, long[] c) {
        long room = 0, high = 0, low = 0;
        for (int i = 0; i < n; i++) {
            room += c[i] - a[i];
            high = Math.max(high, c[i]);
        }
        if (room < k) return -1;
        while (low < high) {
            long mid = (low + high + 1) / 2, need = 0;
            for (int i = 0; i < n; i++) need += Math.min(c[i], Math.max(a[i], mid)) - a[i];
            if (need <= k)  // viz: level
                low = mid;
            else
                high = mid - 1;
        }
        long total = 0, used = 0;
        for (int i = 0; i < n; i++) {
            long top = Math.min(c[i], Math.max(a[i], low));
            used += top - a[i];
            total += top * (top + 1) / 2 - a[i] * (a[i] + 1) / 2;
        }
        return total + (k - used) * (low + 1);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long k = in.nextLong();
        long[] a = new long[n];
        long[] c = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        for (int i = 0; i < n; i++) c[i] = in.nextLong();
        System.out.println(totalTurns(n, k, a, c));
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
