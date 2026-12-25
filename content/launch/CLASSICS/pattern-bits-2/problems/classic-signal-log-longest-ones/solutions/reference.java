import java.io.*;
import java.util.*;

public class Main {
    static int longestRun(long n) {
        int clean = 0, changed = 0, best = 0;
        for (int place = 0; place < 32; place++) {
            if (((n >> place) & 1) == 1) {
                clean++;
                changed++;
            } else {
                changed = clean + 1;
                clean = 0;
            }
            if (changed > best) {
                best = changed;  // viz: better
            }
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < t; i++) out.append(longestRun(in.nextLong())).append(' ');
        System.out.println(out.toString().trim());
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
