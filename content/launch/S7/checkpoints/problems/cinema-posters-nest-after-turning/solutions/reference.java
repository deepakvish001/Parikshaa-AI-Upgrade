import java.io.*;
import java.util.*;

public class Main {
    static int longestNest(int[] a, int[] b) {
        int n = a.length;
        long[] posters = new long[n];
        for (int i = 0; i < n; i++)
            posters[i] = Math.min(a[i], b[i]) * 10000000L - Math.max(a[i], b[i]);
        java.util.Arrays.sort(posters);
        int[] tail = new int[n];
        int len = 0;
        for (long key : posters) {
            int side = (int) ((10000000L - Math.floorMod(key, 10000000L)) % 10000000L);
            int lo = 0, hi = len;
            while (lo < hi) {
                int mid = (lo + hi) / 2;
                if (tail[mid] < side) lo = mid + 1;
                else hi = mid;
            }
            tail[lo] = side;  // viz: place
            if (lo == len) len++;
        }
        return len;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n], b = new int[n];
        for (int i = 0; i < n; i++) {
            a[i] = in.nextInt();
            b[i] = in.nextInt();
        }
        System.out.println(longestNest(a, b));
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
