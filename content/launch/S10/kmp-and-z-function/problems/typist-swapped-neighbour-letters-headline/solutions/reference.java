import java.io.*;
import java.util.*;

public class Main {
    static int[] zArray(char[] s) {
        int n = s.length;
        int[] z = new int[n];
        for (int i = 1, left = 0, right = 0; i < n; i++) {
            int k = i < right ? Math.min(right - i, z[i - left]) : 0;
            while (i + k < n && s[k] == s[i + k]) k++;
            z[i] = k;
            if (i + k > right) {
                left = i;
                right = i + k;
            }
        }
        return z;
    }

    // Return {number of windows carrying p, 1-based start of the first; 0 if none}.
    static int[] findHeadline(String p, String t) {
        int m = p.length(), n = t.length();
        int[] front = zArray((p + "#" + t).toCharArray());
        String rp = new StringBuilder(p).reverse().toString();
        String rt = new StringBuilder(t).reverse().toString();
        int[] back = zArray((rp + "#" + rt).toCharArray());
        int total = 0, first = 0;
        for (int i = 0; i + m <= n; i++) {
            int a = front[m + 1 + i];
            boolean good = a >= m;
            if (!good && a + 1 < m && t.charAt(i + a) == p.charAt(a + 1) && t.charAt(i + a + 1) == p.charAt(a)) {
                int b = back[m + 1 + n - i - m];
                good = b >= m - a - 2;
            }
            total += good ? 1 : 0;  // viz: window
            if (good && first == 0) first = i + 1;
        }
        return new int[] {total, first};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String p = in.next();
        String t = in.next();
        int[] answer = findHeadline(p, t);
        System.out.println(answer[0] + " " + answer[1]);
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
