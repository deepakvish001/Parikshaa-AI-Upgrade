import java.io.*;
import java.util.*;

public class Main {
    static long totalTurns(int[] a) {
        int n = a.length;
        int low = a[0], high = a[0];
        for (int x : a) {
            low = Math.min(low, x);
            high = Math.max(high, x);
        }
        long lengths = (long) (n * (n + 1) * (n + 2)) / 6, far = 0;
        for (int t = low; t < high; t++) {
            int[] seen = new int[2 * n + 1];
            int at = n;
            long below = 0, above = 0, dist = 0;
            seen[at] = 1;
            for (int x : a) {
                int here = seen[at];
                if (x > t) {
                    dist += below + here - above;
                    below += here;
                    at++;
                    above -= seen[at];
                } else {
                    dist += above + here - below;
                    above += here;
                    at--;
                    below -= seen[at];
                }
                seen[at]++;
                far += dist;  // viz: walk
            }
        }
        return ((high - low) * lengths - far) / 2 % 1000000007L;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(totalTurns(a));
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
