import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] s = new int[n], d = new int[n];   // booking i + 1 starts at minute s[i] and lasts d[i] minutes
        for (int i = 0; i < n; i++) {
            s[i] = in.nextInt();
            d[i] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            int t = in.nextInt();
            int ans = 0;   // TODO: the number of the booking that holds minute t, or 0
            out.append(ans).append('\n');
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
