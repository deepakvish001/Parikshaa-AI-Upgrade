import java.io.*;
import java.util.*;

public class Main {
    // nxt[i] is the station after station i; 0 means the line ends.
    // pa walks line A and then line B; pb walks line B and then line A.
    // Both walk lenA + lenB stations in total, so they reach the junction (or the end) together.
    static int firstCommon(int[] nxt, int a, int b) {
        int pa = a;
        int pb = b;
        while (pa != pb) {
            pa = (pa != 0) ? nxt[pa] : b;
            pb = (pb != 0) ? nxt[pb] : a;  // viz: step
        }
        if (pa == 0) {
            return -1;  // viz: none
        }
        return pa;  // viz: found
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt(), a = in.nextInt(), b = in.nextInt();
            // The station codes are read but never compared: two stations can share a code.
            int[] val = new int[n + 1];
            int[] nxt = new int[n + 1];
            for (int i = 1; i <= n; i++) val[i] = in.nextInt();
            for (int i = 1; i <= n; i++) nxt[i] = in.nextInt();
            out.append(firstCommon(nxt, a, b)).append('\n');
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
