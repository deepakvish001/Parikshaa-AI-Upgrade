import java.io.*;
import java.util.*;

public class Main {
    // Return {length, start of the middle copy (1-based)}, or {0, 0}.
    static int[] bestMotif(String s) {
        int n = s.length();
        char[] c = s.toCharArray();
        int[] z = new int[n];
        for (int i = 1, left = 0, right = 0; i < n; i++) {
            int k = 0;
            if (i < right) k = Math.min(right - i, z[i - left]);
            while (i + k < n && c[k] == c[i + k]) k++;
            z[i] = k;
            if (i + k > right) { left = i; right = i + k; }
        }
        int low = n / 3 + 1, high = n / 3, widest = 0;
        for (int len = n / 3; len >= 1; len--) {
            while (low > len) widest = Math.max(widest, z[--low]);
            while (high < n - 2 * len) widest = Math.max(widest, z[++high]);
            boolean ends = z[n - len] == len;  // viz: try
            if (ends && widest >= len) {
                for (int start = len; start <= n - 2 * len; start++)
                    if (z[start] >= len) return new int[] {len, start + 1};
            }
        }
        return new int[] {0, 0};
    }
    public static void main(String[] args) throws IOException {
        In in = new In();
        String s = in.next();
        int[] answer = bestMotif(s);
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
