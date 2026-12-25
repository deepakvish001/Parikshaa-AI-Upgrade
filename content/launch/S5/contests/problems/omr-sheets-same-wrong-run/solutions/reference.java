import java.io.*;
import java.util.*;

public class Main {
    // key, a and b have length q. Return {matches, first, last}.
    static int[] longestRun(int q, String key, String a, String b) {
        int[] best = {0, 0, 0};
        int count = 0, first = 0;
        for (int i = 0; i < q; i++) {
            if (a.charAt(i) == '-' || b.charAt(i) == '-') continue;
            if (a.charAt(i) == b.charAt(i) && a.charAt(i) != key.charAt(i)) {
                if (count == 0) first = i + 1;
                count++;  // viz: match
                if (count > best[0]) best = new int[] {count, first, i + 1};
            } else {
                count = 0;  // viz: stop
            }
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        String key = in.next(), a = in.next(), b = in.next();
        int[] best = longestRun(q, key, a, b);
        System.out.println(best[0] + " " + best[1] + " " + best[2]);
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
