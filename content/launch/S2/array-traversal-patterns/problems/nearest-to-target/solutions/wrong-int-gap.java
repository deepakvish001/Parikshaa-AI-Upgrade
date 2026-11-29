import java.io.*;
import java.util.*;

public class Main {
    // Wrong: every position and the target fit in an int, so the gap is an int too. A gap of
    // 4000000000 wraps around and looks small, so a far value can be taken as the nearest.
    static int nearestToTarget(int[] a, int t) {
        int n = a.length;
        int best = a[0];
        int bestGap = Math.abs(a[0] - t);
        for (int i = 1; i < n; i++) {
            int gap = Math.abs(a[i] - t);
            if (gap < bestGap || (gap == bestGap && a[i] < best)) {
                best = a[i];
                bestGap = gap;
            }
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int t = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(nearestToTarget(a, t));
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
