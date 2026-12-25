import java.io.*;
import java.util.*;

public class Main {
    static int near(int u, int k, int c, int n) {
        if (k == 0) return u >= c ? u - c : -1;
        if (k == 1) return u + c < n ? u + c : -1;
        if (k == 2) return u % c > 0 ? u - 1 : -1;
        return u % c + 1 < c ? u + 1 : -1;
    }

    // fort holds the rows. Return the largest gap of a walk of at most s steps, or -1.
    static int bestGap(String[] fort, int s) {
        int r = fort.length, c = fort[0].length(), n = r * c;
        char[] grid = String.join("", fort).toCharArray();
        int[] gap = new int[n], queue = new int[n], d = new int[n];
        Arrays.fill(gap, -1);
        int tail = 0;
        for (int u = 0; u < n; u++)
            if (grid[u] == 'G') {
                gap[u] = 0;
                queue[tail++] = u;
            }
        for (int h = 0; h < tail; h++) {
            int u = queue[h];
            for (int k = 0; k < 4; k++) {
                int v = near(u, k, c, n);
                if (v >= 0 && gap[v] < 0) {
                    gap[v] = gap[u] + 1;  // viz: spread
                    queue[tail++] = v;
                }
            }
        }
        int low = -1, high = r + c;
        while (high - low > 1) {
            int g = (low + high) / 2;
            boolean fits = false;
            if (gap[0] >= g) {
                Arrays.fill(d, -1);
                d[0] = 0;
                queue[0] = 0;
                int end = 1;
                for (int h = 0; h < end; h++) {
                    int u = queue[h];
                    for (int k = 0; k < 4; k++) {
                        int v = near(u, k, c, n);
                        if (v >= 0 && d[v] < 0 && gap[v] >= g && grid[v] != '#') {
                            d[v] = d[u] + 1;
                            queue[end++] = v;
                        }
                    }
                }
                fits = d[n - 1] >= 0 && d[n - 1] <= s;
            }
            if (fits) low = g;
            else high = g;
        }
        return low;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int r = in.nextInt(), c = in.nextInt(), s = in.nextInt();
        String[] fort = new String[r];
        for (int i = 0; i < r; i++) fort[i] = in.next();
        System.out.println(bestGap(fort, s));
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
