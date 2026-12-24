import java.io.*;
import java.util.*;

public class Main {
    static long strongestBlend(int[] s, int d) {
        int top = 0;
        for (int x : s) top = Math.max(top, x);
        long[] total = new long[top + 1];
        long[] best = new long[top + 1];
        for (int x : s) total[x] += x;
        for (int v = 1; v <= top; v++) {
            long before = v - d - 1 > 0 ? best[v - d - 1] : 0;
            best[v] = Math.max(best[v - 1], total[v] + before);  // viz: value
        }
        return best[top];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int d = in.nextInt();
        int[] s = new int[n];
        for (int i = 0; i < n; i++) s[i] = in.nextInt();
        System.out.println(strongestBlend(s, d));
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
