import java.io.*;
import java.util.*;

public class Main {
    static int closePairs(String a, String b, int d) {
        int n = a.length(), width = 2 * d + 1;
        int[] prev = new int[width + 1];
        int[] cur = new int[width + 1];
        for (int i = 1; i <= n; i++) {
            int left = prev[0];
            for (int k = 0; k < width; k++) {
                int j = i - d + k;
                left = Math.max(left, prev[k + 1]);
                if (j > 0 && j <= n && b.charAt(j - 1) == a.charAt(i - 1)) left = Math.max(left, prev[k] + 1);
                cur[k] = left;
            }
            cur[width] = left;
            int[] swap = prev; prev = cur; cur = swap;  // viz: row
        }
        return prev[d];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String a = in.next();
        String b = in.next();
        int d = in.nextInt();
        System.out.println(closePairs(a, b, d));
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
