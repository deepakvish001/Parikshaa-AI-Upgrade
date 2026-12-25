import java.io.*;
import java.util.*;

public class Main {
    static long almostLucky(String s) {
        int n = s.length();
        char[] fwd = s.toCharArray();
        char[] back = new StringBuilder(s).reverse().toString().toCharArray();
        int m = 2 * n + 1;
        char[] t = new char[m];
        for (int i = 0; i < m; i++) t[i] = i % 2 == 0 ? '#' : fwd[i / 2];
        int[] d = new int[m];
        int left = 0, right = -1;
        long total = 0;
        for (int i = 0; i < m; i++) {
            int k = i > right ? 0 : Math.min(d[left + right - i], right - i);
            while (i - k - 1 >= 0 && i + k + 1 < m && t[i - k - 1] == t[i + k + 1]) k++;
            d[i] = k;
            if (i + k > right) {
                left = i - k;
                right = i + k;
            }
            int a = (i - k) / 2, b = a + k;
            total += (k + 1) / 2;
            if (a > 0 && b < n) {
                int more = 0, high = Math.min(a - 1, n - b - 1);
                int x = b + 1, y = n - a + 1;
                if (high > 0 && fwd[x] == back[y]) {
                    more = 1;
                    while (more < high) {
                        int mid = (more + high + 1) / 2;
                        if (Arrays.equals(fwd, x + more, x + mid, back, y + more, y + mid)) more = mid;
                        else high = mid - 1;
                    }
                }
                total += 1 + more;  // viz: skip
            }
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        System.out.println(almostLucky(in.next()));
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
