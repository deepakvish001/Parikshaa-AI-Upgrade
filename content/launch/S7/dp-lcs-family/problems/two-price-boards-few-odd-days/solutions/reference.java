import java.io.*;
import java.util.*;

public class Main {
    static int almostSame(String first, String second, int k) {
        char[] a = first.toCharArray();
        char[] b = second.toCharArray();
        int n = a.length, m = b.length, best = 0;
        for (int shift = -(n - 1); shift < m; shift++) {
            int i = Math.max(0, -shift), j = Math.max(0, shift);
            int len = Math.min(n - i, m - j);
            int odd = 0, left = 0;
            for (int right = 0; right < len; right++) {
                if (a[i + right] != b[j + right]) odd++;
                while (odd > k) {
                    if (a[i + left] != b[j + left]) odd--;
                    left++;
                }
                if (right - left + 1 > best) {
                    best = right - left + 1;  // viz: longer
                }
            }
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int k = in.nextInt();
        String a = in.next();
        String b = in.next();
        System.out.println(almostSame(a, b, k));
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
