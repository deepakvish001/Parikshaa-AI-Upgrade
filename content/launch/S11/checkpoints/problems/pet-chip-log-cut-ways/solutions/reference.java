import java.io.*;
import java.util.*;

public class Main {
    static final long M = 1000000007L;
    static int[] zValues(char[] s) {
        int n = s.length;
        int[] z = new int[n];
        for (int i = 1, l = 0, r = 0; i < n; i++) {
            int k = i < r ? Math.min(r - i, z[i - l]) : 0;
            while (i + k < n && s[k] == s[i + k]) k++;
            z[i] = k;
            if (i + k > r) {
                l = i;
                r = i + k;
            }
        }
        return z;
    }

    static long countCuts(String p, String t) {
        int n = t.length(), m = p.length();
        int[] front = zValues((p + "#" + t).toCharArray());
        String rp = new StringBuilder(p).reverse().toString();
        String rt = new StringBuilder(t).reverse().toString();
        int[] back = zValues((rp + "#" + rt).toCharArray());
        long[] tree = new long[n + 2], total = new long[n + 2], ways = new long[n + 1];
        int[] head = new int[n + 2], next = new int[n + 1];
        java.util.Arrays.fill(head, -1);
        ways[0] = 1;
        for (int b = 1; b <= n; b++) {
            int a = b - 1;
            total[b] = (total[a] + ways[a]) % M;
            int reach = front[m + 1 + a];
            if (reach > 0) {
                for (int i = a + 1; i <= n; i += i & -i) tree[i] += ways[a];
                next[a] = head[a + reach + 1];
                head[a + reach + 1] = a;
            }
            for (int old = head[b]; old >= 0; old = next[old])
                for (int i = old + 1; i <= n; i += i & -i) tree[i] -= ways[old];
            int low = b - back[m + 1 + (n - b)];
            long found = total[b] - total[low] + M;
            for (int i = low; i > 0; i &= i - 1) found += tree[i];
            ways[b] = found % M;  // viz: end
        }
        return ways[n];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String p = in.next();
        String t = in.next();
        System.out.println(countCuts(p, t));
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
