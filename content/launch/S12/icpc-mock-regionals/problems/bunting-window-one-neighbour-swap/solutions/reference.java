import java.io.*;
import java.util.*;

public class Main {
    static int[] zValues(char[] w) {
        int len = w.length;
        int[] z = new int[len];
        int left = 0, right = 0;
        for (int i = 1; i < len; i++) {
            int k = 0;
            if (i < right) k = Math.min(right - i, z[i - left]);
            while (i + k < len && w[k] == w[i + k]) k++;
            z[i] = k;
            if (i + k > right) { left = i; right = i + k; }
        }
        return z;
    }

    // Return the number of starts where the piece equals p after at most one neighbour swap.
    static int countPlaces(String s, String p) {
        int n = s.length(), m = p.length();
        int[] front = zValues((p + "#" + s).toCharArray());
        String rp = new StringBuilder(p).reverse().toString();
        String rs = new StringBuilder(s).reverse().toString();
        int[] back = zValues((rp + "#" + rs).toCharArray());
        int total = 0;
        for (int i = 0; i + m <= n; i++) {
            int a = front[m + 1 + i];
            int b = back[m + 1 + n - m - i];
            boolean good = a == m;
            if (!good && a + 1 < m && b >= m - a - 2) good = s.charAt(i + a) == p.charAt(a + 1) && s.charAt(i + a + 1) == p.charAt(a);
            total += good ? 1 : 0;  // viz: start
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String s = in.next();
        String p = in.next();
        System.out.println(countPlaces(s, p));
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
