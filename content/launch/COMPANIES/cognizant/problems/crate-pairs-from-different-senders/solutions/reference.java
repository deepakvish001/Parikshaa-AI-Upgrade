import java.io.*;
import java.util.*;

public class Main {
    // Return the number of pairs i < j with s[i] != s[j] and w[i] + w[j] a multiple of k.
    static long cratePairs(int k, int[] w, int[] s) {
        java.util.HashMap<Integer, Integer> everyone = new java.util.HashMap<>();
        java.util.HashMap<Long, Integer> own = new java.util.HashMap<>();
        long total = 0;
        for (int i = 0; i < w.length; i++) {
            int r = w[i] % k;
            int need = (k - r) % k;
            long base = s[i] * 1000000000L;
            total += everyone.getOrDefault(need, 0) - own.getOrDefault(base + need, 0);  // viz: match
            everyone.merge(r, 1, Integer::sum);
            own.merge(base + r, 1, Integer::sum);
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        int[] w = new int[n];
        int[] s = new int[n];
        for (int i = 0; i < n; i++) w[i] = in.nextInt();
        for (int i = 0; i < n; i++) s[i] = in.nextInt();
        System.out.println(cratePairs(k, w, s));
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
