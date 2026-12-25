import java.io.*;
import java.util.*;

public class Main {
    static int[] zMatch(String p, String t) {
        char[] s = (p + "#" + t).toCharArray();
        int len = s.length, left = 0, right = 0;
        int[] z = new int[len];
        for (int i = 1; i < len; i++) {
            int k = 0;
            if (i < right) k = Math.min(z[i - left], right - i);
            while (i + k < len && s[k] == s[i + k]) k++;
            if (i + k > right) {
                left = i;
                right = i + k;
            }
            z[i] = k;
        }
        return Arrays.copyOfRange(z, p.length() + 1, len);
    }

    static long countNoisy(String t, String p, int G) {
        int n = t.length(), m = p.length();
        int[] head = zMatch(p, t);
        int[] back = zMatch(new StringBuilder(p).reverse().toString(), new StringBuilder(t).reverse().toString());
        int[] tail = new int[n + 1];
        for (int i = 0; i < n; i++) {
            head[i] = Math.min(head[i], m - 1);
            tail[n - i] = Math.min(back[i], m - 1);
        }
        int[] tree = new int[m + 1];
        long total = 0;
        int inside = 0;
        for (int end = m + 1; end <= n; end++) {
            int fresh = head[end - m - 1];
            if (fresh > 0) {
                for (int i = fresh; i < m; i += i & -i) tree[i]++;
                inside++;
            }
            long old = (long) end - m - G - 1;
            if (old >= 0 && head[(int) old] > 0) {
                for (int i = head[(int) old]; i < m; i += i & -i) tree[i]--;
                inside--;
            }
            if (tail[end] > 0) {  // viz: end
                int below = 0;
                for (int i = m - tail[end] - 1; i > 0; i &= i - 1) below += tree[i];
                total += inside - below;
            }
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String t = in.next();
        String p = in.next();
        int G = in.nextInt();
        System.out.println(countNoisy(t, p, G));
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
