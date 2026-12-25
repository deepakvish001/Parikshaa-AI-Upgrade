import java.io.*;
import java.util.*;

public class Main {
    static int fewestStamps(String s, int w) {
        int n = s.length();
        int m = 2 * n + 1;
        char[] t = new char[m];
        for (int i = 0; i < m; i++) t[i] = i % 2 == 0 ? '#' : s.charAt(i / 2);
        int[] d = new int[m];
        int[] reach = new int[n + 1];
        int left = 0, right = -1;
        for (int i = 0; i < m; i++) {
            int k = i > right ? 0 : Math.min(d[left + right - i], right - i);
            while (i - k - 1 >= 0 && i + k + 1 < m && t[i - k - 1] == t[i + k + 1]) k++;
            d[i] = k;
            if (i + k > right) {
                left = i - k;
                right = i + k;
            }
            int width = k;
            if (width > w) width = w - (k - w) % 2;
            int start = (i - width) / 2;
            reach[start] = Math.max(reach[start], start + width);  // viz: centre
        }
        int stamps = 0, done = 0, far = 0;
        for (int x = 0; x < n; x++) {
            far = Math.max(far, reach[x]);
            if (x == done) {
                done = far;
                stamps++;
            }
        }
        return stamps;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String s = in.next();
        System.out.println(fewestStamps(s, in.nextInt()));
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
