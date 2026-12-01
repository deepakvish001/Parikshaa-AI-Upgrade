import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] cap = new int[n], rent = new int[n];
        for (int i = 0; i < n; i++) {
            cap[i] = in.nextInt();
            rent[i] = in.nextInt();
        }
        // TODO: prepare what you need from the halls here
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            int g = in.nextInt();
            int ans = 0;   // TODO: the smallest rent among the halls with capacity >= g, or -1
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
