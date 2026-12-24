import java.io.*;
import java.util.*;

public class Main {
    static int bestScore(String a, String b, int k) {
        int m = b.length();
        int[] best = new int[m + 1], end = new int[m + 1];
        for (int i = 0; i < a.length(); i++) {
            int[] nextBest = new int[m + 1], nextEnd = new int[m + 1];
            for (int j = 1; j <= m; j++) {
                int top = Math.max(best[j], nextBest[j - 1]);
                if (a.charAt(i) == b.charAt(j - 1)) {
                    int here = best[j - 1] + 1;
                    if (end[j - 1] > 0) here = Math.max(here, end[j - 1] + 1 + k);
                    nextEnd[j] = here;
                    top = Math.max(top, here);
                }
                nextBest[j] = top;
            }
            best = nextBest;
            end = nextEnd;  // viz: row
        }
        return best[m];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String a = in.next(), b = in.next();
        int k = in.nextInt();
        System.out.println(bestScore(a, b, k));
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
