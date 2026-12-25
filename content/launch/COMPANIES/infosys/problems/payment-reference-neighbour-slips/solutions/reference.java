import java.io.*;
import java.util.*;

public class Main {
    static long countSlips(int n, int k, String[] codes) {
        HashMap<String, Integer> seen = new HashMap<>();
        long total = 0;
        for (int j = 0; j < n; j++) {
            char[] c = codes[j].toCharArray();
            for (int p = 0; p + 1 < c.length; p++) {
                if (c[p] != c[p + 1]) {
                    char t = c[p]; c[p] = c[p + 1]; c[p + 1] = t;
                    total += seen.getOrDefault(new String(c), 0);
                    c[p + 1] = c[p]; c[p] = t;
                }
            }
            seen.merge(codes[j], 1, Integer::sum);                 // viz: add
            if (j >= k) seen.merge(codes[j - k], -1, Integer::sum);  // viz: drop
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        String[] codes = new String[n];
        for (int i = 0; i < n; i++) codes[i] = in.next();
        System.out.println(countSlips(n, k, codes));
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
