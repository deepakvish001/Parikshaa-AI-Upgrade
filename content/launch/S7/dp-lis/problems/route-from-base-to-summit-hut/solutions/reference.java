import java.io.*;
import java.util.*;

public class Main {
    // The post numbers of the halts, or an empty array when there is no route.
    static int[] bestRoute(int n, int[] h) {
        if (n > 1 && h[0] >= h[n - 1]) return new int[0];
        int[] reach = new int[n];
        int[] ends = new int[n];
        ends[0] = -h[n - 1];
        int size = 1;
        reach[n - 1] = 1;
        for (int i = n - 2; i >= 0; i--) {
            if (h[i] >= h[n - 1]) continue;
            int lo = 0, hi = size;
            while (lo < hi) {
                int mid = (lo + hi) / 2;
                if (ends[mid] < -h[i]) lo = mid + 1;
                else hi = mid;
            }
            ends[lo] = -h[i];
            if (lo == size) size++;
            reach[i] = lo + 1;  // viz: reach
        }
        int[] route = new int[reach[0]];
        route[0] = 1;
        int need = reach[0] - 1, last = h[0], at = 1;
        for (int i = 1; i < n; i++) {
            if (reach[i] == need && h[i] > last) {
                route[at++] = i + 1;  // viz: halt
                need--;
                last = h[i];
            }
        }
        return route;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] h = new int[n];
        for (int i = 0; i < n; i++) h[i] = in.nextInt();
        int[] route = bestRoute(n, h);
        if (route.length == 0) {
            System.out.println(-1);
        } else {
            StringBuilder out = new StringBuilder();
            for (int p : route) out.append(p).append(' ');
            System.out.println(route.length);
            System.out.println(out.toString().trim());
        }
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
