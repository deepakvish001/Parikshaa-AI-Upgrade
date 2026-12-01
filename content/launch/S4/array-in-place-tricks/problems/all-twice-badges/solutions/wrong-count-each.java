import java.io.*;
import java.util.*;

// Correct answers, but too slow: for every card x from 1 to n it counts x over all n scans.
// That is exactly n^2 = 10^10 comparisons for n = 10^5.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] c = new int[n];
        for (int i = 0; i < n; i++) c[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int x = 1; x <= n; x++) {
            int cnt = 0;
            for (int i = 0; i < n; i++) {
                if (c[i] == x) cnt++;
            }
            if (cnt == 2) {
                if (out.length() > 0) out.append(' ');
                out.append(x);
            }
        }
        if (out.length() == 0) out.append("NONE");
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
