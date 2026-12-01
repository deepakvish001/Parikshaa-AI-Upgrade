import java.io.*;
import java.util.*;

public class Main {
    // Builds the right stack of next-higher days, but walks down it one day at a time instead of
    // binary searching. When the river rises slowly and c is large, each walk passes about c days
    // or the whole chain: billions of steps on the anti tests.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int c = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        int[] ans = new int[n];
        int[] st = new int[n];
        int top = 0;
        for (int d = n - 1; d >= 0; d--) {
            long limit = (long) a[d] + c;
            ans[d] = -1;
            for (int p = top - 1; p >= 0; p--) {
                if (a[st[p]] > limit) {
                    ans[d] = st[p] - d;
                    break;
                }
            }
            while (top > 0 && a[st[top - 1]] <= a[d]) top--;
            st[top++] = d;
        }
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            if (i > 0) out.append(' ');
            out.append(ans[i]);
        }
        System.out.println(out);
    }
}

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
