import java.io.*;
import java.util.*;

// Correct answers, but too slow: for every group and every way the line can start, it counts
// all k shirts again. With n = 2 * 10^5 and k = 10^5 that is about 3 * 10^10 comparisons.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        String s = in.next();
        String pat = "AJP";
        int best = k;
        for (int j = 0; j + k <= n; j++) {
            for (int o = 0; o < 3; o++) {
                int c = 0;
                for (int t = 0; t < k; t++) if (s.charAt(j + t) != pat.charAt((t + o) % 3)) c++;
                if (c < best) best = c;
            }
        }
        System.out.println(best);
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
