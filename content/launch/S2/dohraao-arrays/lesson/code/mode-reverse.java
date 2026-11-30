import java.io.*;
import java.util.*;

public class Main {
    static int[] cnt = new int[101];   // values are 1..100

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            int[] a = new int[n];
            for (int i = 0; i < n; i++) {
                a[i] = in.nextInt();
                cnt[a[i]]++;
            }
            // Most common value (smallest on a tie), then the array in reverse.
            int best = a[0];
            for (int v = 1; v <= 100; v++)
                if (cnt[v] > cnt[best]) best = v;
                else if (cnt[v] == cnt[best] && v < best) best = v;
            out.append(best).append(':');
            for (int i = n - 1; i >= 0; i--) out.append(' ').append(a[i]);
            out.append('\n');
            for (int x : a) cnt[x] = 0;   // reset for the next test
        }
        System.out.print(out);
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
}
