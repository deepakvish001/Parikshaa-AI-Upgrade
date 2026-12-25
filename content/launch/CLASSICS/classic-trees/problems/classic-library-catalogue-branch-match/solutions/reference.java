import java.io.*;
import java.util.*;

public class Main {
    static int[] flatten(int size, int[] val, int[] left, int[] right) {
        int[] out = new int[2 * size + 1];
        int[] st = new int[2 * size + 2];
        int top = 0, len = 0;
        st[top++] = 1;
        while (top > 0) {
            int x = st[--top];
            if (x == 0) { out[len++] = 20001; continue; }
            out[len++] = val[x];
            st[top++] = right[x];
            st[top++] = left[x];
        }
        return out;
    }

    // Cards are 1..n and 1..m, card 1 is the top, 0 means no card. Return 1 or 0.
    static int isBranch(int n, int[] val, int[] left, int[] right, int m, int[] sval, int[] sleft, int[] sright) {
        int[] text = flatten(n, val, left, right), pat = flatten(m, sval, sleft, sright);
        int[] fail = new int[pat.length];
        int k = 0;
        for (int i = 1; i < pat.length; i++) {
            while (k > 0 && pat[i] != pat[k]) k = fail[k - 1];
            if (pat[i] == pat[k]) k++;
            fail[i] = k;
        }
        int got = 0;
        for (int x : text) {
            while (got > 0 && x != pat[got]) got = fail[got - 1];
            if (x == pat[got]) got++;  // viz: hit
            if (got == pat.length) return 1;
        }
        return 0;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] a = new int[n + 1], al = new int[n + 1], ar = new int[n + 1];
        int[] b = new int[m + 1], bl = new int[m + 1], br = new int[m + 1];
        for (int i = 1; i <= n; i++) { a[i] = in.nextInt(); al[i] = in.nextInt(); ar[i] = in.nextInt(); }
        for (int i = 1; i <= m; i++) { b[i] = in.nextInt(); bl[i] = in.nextInt(); br[i] = in.nextInt(); }
        System.out.println(isBranch(n, a, al, ar, m, b, bl, br));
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
