import java.io.*;
import java.util.*;

public class Main {
    static int fixesWithin(String a, String b, int k) {
        char[] s = a.toCharArray(), t = b.toCharArray();
        int n = s.length, m = t.length, reach = 0;
        if (Math.abs(n - m) > k) return -1;
        int off = k + 1;
        int[] far = new int[2 * k + 3];
        for (int i = 0; i < far.length; i++) far[i] = -1000000000;
        for (int e = 0; e <= k; e++) {
            int[] fresh = far.clone();
            for (int d = -e; d <= e; d++) {
                int x = d + off;
                int i = e == 0 ? 0 : Math.max(Math.max(far[x] + 1, far[x - 1] + 1), far[x + 1]);
                i = Math.min(Math.min(i, n), m + d);
                if (i < 0 || i - d < 0) continue;
                while (i < n && i - d < m && s[i] == t[i - d]) i++;
                fresh[x] = i;
            }
            far = fresh;
            for (int v : far) reach = Math.max(reach, v);  // viz: round
            if (far[n - m + off] >= n) return e;
        }
        return -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String a = in.next();
        String b = in.next();
        System.out.println(fixesWithin(a, b, in.nextInt()));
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
