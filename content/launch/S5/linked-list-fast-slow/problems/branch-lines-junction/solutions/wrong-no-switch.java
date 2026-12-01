import java.io.*;
import java.util.*;

public class Main {
    // Walks both lines together from their starts without lining them up, so when the parts
    // before the junction have different lengths the two pointers pass the junction at different times.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt(), a = in.nextInt(), b = in.nextInt();
            int[] nxt = new int[n + 1];
            for (int i = 1; i <= n; i++) in.nextInt();
            for (int i = 1; i <= n; i++) nxt[i] = in.nextInt();
            int pa = a, pb = b;
            while (pa != 0 && pb != 0 && pa != pb) {
                pa = nxt[pa];
                pb = nxt[pb];
            }
            out.append(pa == pb && pa != 0 ? pa : -1).append('\n');
        }
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
